"""
QRMaster - QR Code Generator & Scanner (Streamlit Version)

This is a Python/Streamlit alternative implementation of the QR code generator.
Run with: streamlit run app.py

Make sure to install dependencies:
pip install -r requirements.txt
"""
import streamlit as st
import qrcode
from qrcode.image.styledpil import StyledPilImage
from qrcode.image.styles.moduledrawers import RoundedModuleDrawer
from qrcode.image.styles.colormasks import SolidFillColorMask
import io
import base64
from PIL import Image
import pandas as pd
import zipfile
import time
from datetime import datetime

# Page configuration
st.set_page_config(
    page_title="QRMaster - QR Code Generator",
    page_icon="📱",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS
st.markdown("""
<style>
    .main-header {
        text-align: center;
        color: #1f2937;
        margin-bottom: 2rem;
    }
    .qr-preview {
        display: flex;
        justify-content: center;
        align-items: center;
        border: 2px dashed #e5e7eb;
        border-radius: 10px;
        padding: 2rem;
        margin: 1rem 0;
        background-color: #f9fafb;
    }
    .download-section {
        display: flex;
        gap: 1rem;
        justify-content: center;
        margin-top: 1rem;
    }
    .stButton>button {
        background-color: #3b82f6;
        color: white;
        border: none;
        border-radius: 5px;
        padding: 0.5rem 1rem;
        cursor: pointer;
    }
    .stButton>button:hover {
        background-color: #2563eb;
    }
</style>
""", unsafe_allow_html=True)

# Initialize session state
if 'history' not in st.session_state:
    st.session_state.history = []

def generate_qr_code(content, error_correction="H", size=300):
    """Generate QR Code with customization"""
    qr = qrcode.QRCode(
        version=None,
        error_correction=getattr(qrcode.constants, f"ERROR_CORRECT_{error_correction}"),
        box_size=10,
        border=4,
    )
    qr.add_data(content)
    qr.make(fit=True)

    # Create styled QR code
    qr_image = qr.make_image(
        image_factory=StyledPilImage,
        module_drawer=RoundedModuleDrawer(),
        color_mask=SolidFillColorMask(front_color=(0, 0, 0), back_color=(255, 255, 255))
    )

    # Resize if needed
    if size and size != 300:
        qr_image = qr_image.resize((size, size), Image.LANCZOS)

    return qr_image

def get_qr_download_link(image, filename):
    """Generate download link for QR code"""
    buffered = io.BytesIO()
    image.save(buffered, format="PNG")
    img_str = base64.b64encode(buffered.getvalue()).decode()

    href = f'<a href="data:image/png;base64,{img_str}" download="{filename}" style="text-decoration: none;">📥 Download PNG</a>'
    return href

def get_csv_download_link(df, filename):
    """Generate download link for CSV"""
    csv = df.to_csv(index=False)
    b64 = base64.b64encode(csv.encode()).decode()
    href = f'<a href="data:file/csv;base64,{b64}" download="{filename}" style="text-decoration: none;">📥 Download CSV</a>'
    return href

def create_qr_zip(qr_dict):
    """Create ZIP file with multiple QR codes"""
    zip_buffer = io.BytesIO()
    with zipfile.ZipFile(zip_buffer, 'w', zipfile.ZIP_DEFLATED) as zip_file:
        for name, qr_image in qr_dict.items():
            img_buffer = io.BytesIO()
            qr_image.save(img_buffer, format='PNG')
            zip_file.writestr(f"{name}.png", img_buffer.getvalue())

    zip_buffer.seek(0)
    return zip_buffer

def format_wifi_string(ssid, password, security_type):
    """Format WiFi QR code string"""
    if security_type.lower() == "nopass":
        return f"WIFI:T:nopass;S:{ssid};P:;;"
    else:
        return f"WIFI:T:{security_type};S:{ssid};P:{password};;"

def format_vcard(name, email, phone, company):
    """Format vCard string"""
    vcard = "BEGIN:VCARD\nVERSION:3.0\n"
    if name:
        vcard += f"FN:{name}\n"
    if email:
        vcard += f"EMAIL:{email}\n"
    if phone:
        vcard += f"TEL:{phone}\n"
    if company:
        vcard += f"ORG:{company}\n"
    vcard += "END:VCARD"
    return vcard

def main():
    st.markdown("<h1 class='main-header'>📱 QRMaster - QR Code Generator</h1>", unsafe_allow_html=True)
    st.markdown("<p style='text-align: center; color: #6b7280;'>Generate QR codes for text, URLs, WiFi, contacts and more</p>", unsafe_allow_html=True)

    # Sidebar for history and settings
    with st.sidebar:
        st.header("📋 QR History")
        if st.session_state.history:
            for i, item in enumerate(reversed(st.session_state.history[-10:])):  # Show last 10
                with st.expander(f"{item['type'].title()} - {item['timestamp'].strftime('%H:%M')}"):
                    st.text(item['content'][:50] + "..." if len(item['content']) > 50 else item['content'])
                    qr_img = generate_qr_code(item['content'], size=150)
                    st.image(qr_img, width=150)
                    st.markdown(get_qr_download_link(qr_img, f"qr_{item['timestamp'].strftime('%Y%m%d_%H%M%S')}.png"), unsafe_allow_html=True)
        else:
            st.info("No QR codes generated yet")

        if st.session_state.history:
            st.markdown("---")
            if st.button("🗑️ Clear History", use_container_width=True):
                st.session_state.history = []
                st.rerun()

    # Main content area
    col1, col2 = st.columns([1, 1])

    with col1:
        st.header("⚙️ QR Code Settings")

        # QR Type selection
        qr_type = st.selectbox(
            "QR Code Type",
            ["Text", "URL", "Email", "Phone", "WiFi", "vCard", "Batch Processing"],
            help="Choose the type of QR code to generate"
        )

        # Content input based on type
        content = ""
        error_correction = st.selectbox(
            "Error Correction Level",
            ["L", "M", "Q", "H"],
            index=3,
            help="H = High (best for small codes), L = Low (best for large codes)"
        )

        size = st.slider("QR Code Size", 200, 600, 300, 50, help="Size in pixels")

        if qr_type == "Text":
            content = st.text_area("Enter text to encode", height=100, help="Enter any text you want to encode in the QR code")

        elif qr_type == "URL":
            content = st.text_input("Enter URL", help="Enter the full URL including http:// or https://")

        elif qr_type == "Email":
            email = st.text_input("Email Address", help="Enter the email address")
            subject = st.text_input("Subject (optional)", help="Email subject line")
            if email:
                content = f"mailto:{email}"
                if subject:
                    content += f"?subject={subject}"

        elif qr_type == "Phone":
            phone = st.text_input("Phone Number", help="Enter the phone number with country code")
            if phone:
                content = f"tel:{phone}"

        elif qr_type == "WiFi":
            st.subheader("WiFi Network Details")
            ssid = st.text_input("Network Name (SSID)", help="WiFi network name")
            security = st.selectbox("Security Type", ["WPA", "WPA2", "WPA3", "WEP", "nopass"], help="WiFi security type")
            password = ""
            if security != "nopass":
                password = st.text_input("Password", type="password", help="WiFi password")
            if ssid:
                content = format_wifi_string(ssid, password, security)

        elif qr_type == "vCard":
            st.subheader("Contact Information")
            name = st.text_input("Full Name", help="Contact's full name")
            email = st.text_input("Email Address", help="Contact's email")
            phone = st.text_input("Phone Number", help="Contact's phone number")
            company = st.text_input("Company/Organization", help="Contact's company")
            if any([name, email, phone, company]):
                content = format_vcard(name, email, phone, company)

        elif qr_type == "Batch Processing":
            st.subheader("Generate Multiple QR Codes")
            uploaded_file = st.file_uploader("Upload CSV file", type="csv", help="CSV with one column named 'content' containing the text/URLs to encode")

            if uploaded_file:
                try:
                    df = pd.read_csv(uploaded_file)
                    if 'content' in df.columns:
                        st.success(f"Found {len(df)} items to process")
                        if st.button("🎯 Generate All QRs", use_container_width=True):
                            with st.spinner("Generating QR codes..."):
                                qr_dict = {}
                                progress_bar = st.progress(0)
                                for i, row in df.iterrows():
                                    qr_img = generate_qr_code(str(row['content']), error_correction, size)
                                    qr_dict[f"qr_{i+1}_{str(row['content'])[:20].replace('/', '_')}"] = qr_img
                                    progress_bar.progress((i+1)/len(df))
                                    time.sleep(0.1)  # Small delay to show progress

                                zip_buffer = create_qr_zip(qr_dict)
                                zip_b64 = base64.b64encode(zip_buffer.getvalue()).decode()
                                st.markdown(f'<div class="download-section"><a href="data:application/zip;base64,{zip_b64}" download="batch_qr_codes.zip" style="background: #10b981; color: white; padding: 0.5rem 1rem; border-radius: 5px; text-decoration: none; display: inline-block;">📦 Download All QRs (ZIP)</a></div>', unsafe_allow_html=True)
                                st.success(f"Generated {len(qr_dict)} QR codes successfully!")
                    else:
                        st.error("CSV must contain a 'content' column")
                except Exception as e:
                    st.error(f"Error processing CSV: {str(e)}")

    with col2:
        st.header("📱 QR Code Preview")

        # Generate and display QR code
        if content and qr_type != "Batch Processing":
            try:
                qr_image = generate_qr_code(content, error_correction, size)

                # Display QR code
                st.markdown('<div class="qr-preview">', unsafe_allow_html=True)
                st.image(qr_image, use_container_width=True)
                st.markdown('</div>', unsafe_allow_html=True)

                # Download section
                st.markdown('<div class="download-section">', unsafe_allow_html=True)
                st.markdown(get_qr_download_link(qr_image, f"qr_code_{qr_type.lower()}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.png"), unsafe_allow_html=True)
                st.markdown('</div>', unsafe_allow_html=True)

                # Add to history
                timestamp = datetime.now()
                history_item = {
                    'type': qr_type.lower(),
                    'content': content,
                    'timestamp': timestamp
                }
                st.session_state.history.append(history_item)

                # Show decoded content preview
                with st.expander("🔍 Preview Content"):
                    st.code(content, language="text")

            except Exception as e:
                st.error(f"Error generating QR code: {str(e)}")
        elif qr_type == "Batch Processing":
            st.info("Upload a CSV file to generate multiple QR codes")
        else:
            st.markdown("""
            <div style="display: flex; justify-content: center; align-items: center; border: 2px dashed #e5e7eb; border-radius: 10px; padding: 3rem; margin: 1rem 0; background-color: #f9fafb; color: #6b7280;">
                <div style="text-align: center;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">📱</div>
                    <div>Enter content on the left to generate your QR code</div>
                </div>
            </div>
            """, unsafe_allow_html=True)

    # Footer
    st.markdown("---")
    st.markdown("""
    <div style="text-align: center; color: #6b7280; margin-top: 2rem;">
        <small>QRMaster - Professional QR Code Generator | Built with Streamlit</small>
    </div>
    """, unsafe_allow_html=True)

if __name__ == "__main__":
    main()
