function Step1_EmailForm({ userid, email, setUserId, setEmail, handleSubmit, error }) {
    return (
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
            <h2>Quên mật khẩu</h2>
            <p>Vui lòng nhập các thông tin sau để lấy lại mật khẩu</p>
            <label>Tên đăng nhập:</label>
            <input
                type="text"
                value={userid}
                onChange={(e) => setUserId(e.target.value)}
                required
            />
            <label>Email đã đăng ký:</label>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <button type="submit">Xác nhận</button>
            {error && <p className="error">{error}</p>}
        </form>
    );
}

export default Step1_EmailForm;
