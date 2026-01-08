const ReturnPolicy = () => {
    return (
        <div className="container" style={{ padding: '6rem 1.5rem', maxWidth: '800px' }}>
            <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Return & Refund Policy</h1>

            <div style={{ lineHeight: '1.8', opacity: 0.8 }}>
                <p style={{ marginBottom: '2rem' }}>
                    At VELIN, we take pride in the quality and craftsmanship of our bookmarks. We want you to be completely satisfied with your purchase. If for any reason you are not, we are here to help.
                </p>

                <h3 style={{ marginBottom: '1rem', color: 'var(--color-coffee)' }}>1. Returns</h3>
                <p style={{ marginBottom: '1.5rem' }}>
                    You have 7 calendar days to return an item from the date you received it. To be eligible for a return, your item must be unused and in the same condition that you received it. It must also be in the original packaging.
                </p>

                <h3 style={{ marginBottom: '1rem', color: 'var(--color-coffee)' }}>2. Refunds</h3>
                <p style={{ marginBottom: '1.5rem' }}>
                    Once we receive your item, we will inspect it and notify you that we have received your returned item. We will immediately notify you on the status of your refund after inspecting the item.<br /><br />
                    If your return is approved, we will initiate a refund to your credit card (or original method of payment). You will receive the credit within a certain amount of days, depending on your card issuer's policies.
                </p>

                <h3 style={{ marginBottom: '1rem', color: 'var(--color-coffee)' }}>3. Shipping</h3>
                <p style={{ marginBottom: '1.5rem' }}>
                    You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.
                </p>

                <h3 style={{ marginBottom: '1rem', color: 'var(--color-coffee)' }}>4. Damaged Items</h3>
                <p style={{ marginBottom: '2rem' }}>
                    If you received a damaged product, please notify us immediately for assistance.
                </p>

                <h3 style={{ marginBottom: '1rem', color: 'var(--color-coffee)' }}>Contact Us</h3>
                <p>
                    If you have any questions on how to return your item to us, contact us at <a href="mailto:support@velin.com" style={{ textDecoration: 'underline', color: 'var(--color-coffee)' }}>support@velin.com</a>.
                </p>
            </div>
        </div>
    );
};

export default ReturnPolicy;
