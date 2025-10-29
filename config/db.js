import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const {Pool} = pkg;

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    ssl: {
        rejectUnauthorized: true,
        ca: `-----BEGIN CERTIFICATE-----
MIIEUDCCArigAwIBAgIUDUarv3NkXk14bVjsbc3gnmK02TwwDQYJKoZIhvcNAQEM
BQAwQDE+MDwGA1UEAww1MTc2NGFmYWYtNzhkYi00MTZlLWFlYTktNTUzNDMyZGYx
Mzc2IEdFTiAxIFByb2plY3QgQ0EwHhcNMjUxMDI4MDcwNjEzWhcNMzUxMDI2MDcw
NjEzWjBAMT4wPAYDVQQDDDUxNzY0YWZhZi03OGRiLTQxNmUtYWVhOS01NTM0MzJk
ZjEzNzYgR0VOIDEgUHJvamVjdCBDQTCCAaIwDQYJKoZIhvcNAQEBBQADggGPADCC
AYoCggGBAM2XhTCTupqNWqKGJbmfpsWvAvWgNZ3r+tVfe5m41cdreERJPlE0HV1w
X9FgndD9PqBkWmtF1yeH2MhukzfioOKz9T8CQO4eUO6ltYKS+pB8yucc4bBOvgE+
RP7/TYUOBdkXlwYQN470Y8Fq0Wpvbijb+2q8dYZhGu+XC0W5sKW+7VCN2/jLV5Em
1oOklSoDLGrpomN71EqSkug6ZPgeNo/eKw5Gx1u7fWJYdNEiOyDjTA+7V9hPzqVX
9XvcyC1cBmMGEVSFRDVZXDFzcoNOLwD+YtrzQyjxKrvrcw7Y+UMSrPzCToKLHHuB
HC+R0acHFb1VrHVBx5s4N1ZwiE9G01r3AG7u20QlkT5t9BR0Nqe55igNLRWpjbLZ
eLLVw86c1ulnNeHwebfwcRaIC4JiSctpAlf/L8/trbQYnRqvfOYXWWcTwjgCQ8su
N+LMvhpG00B2/t0cwQvttp+lmTArHECt1MU66HsyCLCay2BpoZge22Y2lHkClAhi
Gj4pg32srwIDAQABo0IwQDAdBgNVHQ4EFgQUrQ1oKQ0SnVjxSPpgHRvlWIVFlUkw
EgYDVR0TAQH/BAgwBgEB/wIBADALBgNVHQ8EBAMCAQYwDQYJKoZIhvcNAQEMBQAD
ggGBAEkcYzQhDI/UbXrzD5aG/YwK9Kzu2SC+8INLw9umaNIIMkfbRHc4UoIbbwft
o03oG+eVfWj6l2caty9DzS2pLurcO9do4MyUVXVDhje4JixwrFIOcQa4as9F38QM
xW/QfkeDtq39urqy3CH5bO4UYdLTKwqpZrego88Hzk1GPy9VfBu8zzh6V4/0hqlH
XiYJiUlDir6zQXvFRwvaX7OJlub8t1MxCpsYeCOqngWBh843HjIGxC0TwSReEbDh
7wga+x2uMHtqXR0JsBRag+Gu1/jap1wHEmPfLTNJ59cmcLEPyPnqHI6lTXobFpFD
a9h6g6UY95tOgPZox3cWoOx7W/VZ5cHmYFW0n90I/hDatS1yxUdOPamRfU7Pf6st
bztmWG0dKs5mIDPzFGlcT9FxfMSmlWIGQUCEqbDmhC4GZ0UxrtX77MJ8/ZzRIlXf
Eb8XyUX8ovh1vFjVXRYxx8H5JjOIuYXljy7PLeiY7COIgDH5Jz2RGDTQ8Rtbuc1c
agW1fQ==
-----END CERTIFICATE-----`,
    },
})

export default pool;