---
written_by: Claude
status: reviewed
sources:
  - ref: acosta-humanez-blazquez-sanz-rational-potentials
    loc: "Remark 8, p. 15 — 문제 '이차식을 가운데로 옮기기'와 같은 발상(계수가 이차식인 방정식을 이차항과 상수항만 있는 꼴로 보고 홀수 조건으로 판정하기). 출처는 모닉인 경우를 코바시치의 알고리즘으로 판정한다"
added: 2026-12-30
---

:::exercise[위삼각행렬 계수의 방정식]
$K$는 표수가 $0$인 미분체이다.

1. $n$이 자연수이고 $A \in M_{n \times n}(K)$의 대각선 아래 성분이 모두 $0$이라 하자. $K$의 어떤 리우빌 확대 $L$과, 대각선 아래 성분이 모두 $0$인 $F \in GL_n(L)$로서 $F' = AF$인 것이 있음을 보여라.
2. $u \in K$이고 $r = u' + u^2$이라 하자. $K$의 어떤 리우빌 확대 $L$ 안에, $\operatorname{Const}(L)$ 위에서 일차독립인 $y'' = ry$의 두 해가 있음을 보여라.
:::

:::solution
**1.** $F$의 $(i, j)$ 성분을 $f_{i,j}$로 쓰고 $i > j$이면 $f_{i,j} = 0$으로 둔다. $A$의 대각선 아래 성분이 $0$이므로 $F' = AF$는 $i > j$에서는 저절로 성립하고, $i \le j$에서는
$$
\begin{aligned}
f_{j,j}' &= a_{j,j}f_{j,j}, \\
f_{i,j}' &= a_{i,i}f_{i,j} + \sum_{k=i+1}^{j} a_{i,k}f_{k,j} \\
&\qquad (i < j)
\end{aligned}
$$
이다. $j = 1, \dots, n$의 순서로, 각 $j$에서 $i = j, j - 1, \dots, 1$의 순서로 $f_{i,j}$를 하나씩 만든다. 지금까지 만든 성분을 모두 원소로 갖는 $K$의 리우빌 확대를 $L_0$이라 하자.
- $i = j$이면 [[liouvillian-extension|리우빌 확대와 리우빌 해]]의 (4)의 (i)에 의해 $L_0$의 리우빌 확대에 $f_{j,j} \ne 0$이고 $f_{j,j}' = a_{j,j}f_{j,j}$인 원소가 있다.
- $i < j$이면 $b = \sum_{k=i+1}^{j} a_{i,k}f_{k,j}$는 이미 $L_0$의 원소이므로, 그 (4)의 (ii)에 의해 $L_0$의 리우빌 확대에 $f_{i,j}' = a_{i,i}f_{i,j} + b$인 원소가 있다.

그 (2)에 의해 새 체도 $K$의 리우빌 확대이다. 유한 번 되풀이하면 $L$과 $F$를 얻고, $\det F = f_{1,1} \cdots f_{n,n} \ne 0$이므로 $F \in GL_n(L)$이다.

**2.** $A = \begin{pmatrix} u & 1 \\ 0 & -u \end{pmatrix}$에 1을 쓴다. $\begin{pmatrix} y \\ x \end{pmatrix}$가 $Y' = AY$의 해이면 $y' = uy + x$, $x' = -ux$이므로
$$
\begin{aligned}
y'' &= u'y + u(uy + x) - ux \\
&= (u' + u^2)y = ry
\end{aligned}
$$
이다. 따라서 $F$의 첫째 행의 $y_1 = f_{1,1}$과 $y_2 = f_{1,2}$는 $y'' = ry$의 해이다.

$\alpha, \beta \in \operatorname{Const}(L)$이고 $\alpha y_1 + \beta y_2 = 0$이라 하자. 미분하면 $y_1' = uy_1$, $y_2' = uy_2 + f_{2,2}$이므로
$$
u(\alpha y_1 + \beta y_2) + \beta f_{2,2} = 0
$$
이고 $\beta f_{2,2} = 0$이다. $f_{2,2} \ne 0$이므로 $\beta = 0$이고, $y_1 = f_{1,1} \ne 0$이므로 $\alpha = 0$이다. 두 해는 일차독립이다.
:::

:::exercise[값매김이 몇 배가 되는가]
$M$은 표수가 $0$인 체, $v$는 $M$의 이산 값매김, $v(s) = 1$이고, $L$은 $M$의 유한 확대이다. $w$는 [[extension-of-a-discrete-valuation-ring|유한 확대로 늘인 이산 값매김환]]의 (2)로 얻은 환의 값매김이고 $e = w(s)$라 하자.

1. $e \le [L : M]$임을 보여라.
2. $n$이 자연수이고 $L = M(\eta)$, $\eta^n = s$이면 $e = n = [L : M]$이고 $w(\eta) = 1$임을 보여라.
3. $M = \mathbb{C}(s)$, $v = \operatorname{ord}_s$이고 $L = M(\eta)$, $\eta^3 = s^2(1 + s)$라 하자. $e$와 $w(\eta)$를 구하고, $w(x) = 1$인 $x \in L$을 하나 적어라.
:::

:::solution
**1.** $w$는 이산 값매김이므로 $w(x) = 1$인 $x \in L$이 있다. $1, x, \dots, x^{e-1}$이 $M$ 위에서 일차독립임을 보이면 된다. 모두 $0$은 아닌 $c_0, \dots, c_{e-1} \in M$에 대하여 $\sum_{j=0}^{e-1} c_jx^j = 0$이라 하자. $c_j \ne 0$이면 앞의 항목의 (3)에 의해
$$
w(c_jx^j) = e\,v(c_j) + j
$$
이다. $0 \le j \le e - 1$이므로 이 값들은 $e$로 나눈 나머지가 서로 다르고, 따라서 서로 다르다. 가장 작은 값을 갖는 항을 $c_kx^k$라 하면 $c_kx^k$는 나머지 항의 합에 $-1$을 곱한 것이다. 나머지 항이 없으면 $c_kx^k = 0$이 되어 모순이다. 있으면 그 합의 $w$의 값은 각 항의 값 가운데 가장 작은 것 이상이라 $w(c_kx^k)$보다 크므로 모순이다.

**2.** $\eta$는 차수가 $n$인 다항식 $T^n - s$의 근이므로 $[L : M] \le n$이다. $n\,w(\eta) = w(s) = e$이고 $e \ge 1$이므로 $w(\eta) \ge 1$이고 $e \ge n$이다. 1과 합치면
$$
n \le e \le [L : M] \le n
$$
이므로 모두 같고 $w(\eta) = 1$이다.

**3.** $v(1 + s) = 0$이므로 $v(s^2(1 + s)) = 2$이고 $3\,w(\eta) = 2e$이다. $3$은 $2e$를 나누므로 $e$를 나눈다. $1 \le e \le [L : M] \le 3$이므로 $e = 3$이고 $w(\eta) = 2$이다. $x = \dfrac{s}{\eta}$이면 $w(x) = 3 - 2 = 1$이다. $n = 3$이지만 2와 달리 $\eta$ 자신의 값은 $1$이 아니다.
:::

:::exercise[이차식을 가운데로 옮기기]
$\alpha, \beta, \gamma, a \in \mathbb{C}$이고 $a^2 = \alpha \ne 0$이라 하자.

1. $y'' = (\alpha z^2 + \beta z + \gamma)y$가 $\mathbb{C}(z)$ 위에서 $0$ 아닌 리우빌 해를 갖는 것은 정확히
   $$
   \frac{1}{a}\left(\gamma - \frac{\beta^2}{4\alpha}\right)
   $$
   이 홀수인 정수일 때임을 보여라. 이 조건이 $a$를 $-a$로 바꾸어도 같은 까닭은 무엇인가?
2. $c$가 정수일 때 $y'' = (4z^2 + 4z + c)y$가 $0$ 아닌 리우빌 해를 갖는 $c$를 모두 구하고, $c = 3$일 때 그런 해를 하나 적어라.
:::

:::solution
**1.** $r = \alpha z^2 + \beta z + \gamma$라 하자. $\lambda^2 = \dfrac{1}{a}$인 $\lambda \in \mathbb{C}$를 잡고 $\mu = -\dfrac{\beta}{2\alpha}$로 둔다. $\alpha\lambda^4 = \dfrac{\alpha}{a^2} = 1$이므로
$$
\begin{aligned}
&\lambda^2r(\lambda z + \mu) \\
&\quad = \lambda^2\left(\alpha(\lambda z)^2 + \gamma - \frac{\beta^2}{4\alpha}\right) \\
&\quad = z^2 + c, \\
&c = \frac{1}{a}\left(\gamma - \frac{\beta^2}{4\alpha}\right)
\end{aligned}
$$
이다.

$u \in \mathbb{C}(z)$에 대하여 $U(z) = \lambda u(\lambda z + \mu)$로 두면 $U' = \lambda^2u'(\lambda z + \mu)$이므로
$$
(U' + U^2)(z) = \lambda^2(u' + u^2)(\lambda z + \mu)
$$
이다. 따라서 $u' + u^2 = r$이면 $U' + U^2 = z^2 + c$이다. $\lambda \ne 0$이므로 $z$를 $\lambda z + \mu$로 바꾸는 것은 거꾸로 할 수 있고, $U' + U^2 = z^2 + c$인 $U$에서 $u' + u^2 = r$인 $u$를 얻는다.

[[riccati-equation-and-liouvillian-solutions|리카티 방정식과 리우빌 해]]의 (4)에 의해, $y'' = ry$와 $y'' = (z^2 + c)y$는 한쪽이 $0$ 아닌 리우빌 해를 가지면 다른 쪽도 그렇다. [[quadratic-potentials-with-liouvillian-solutions|계수가 이차식일 때의 리우빌 해]]의 (1)에 의해 이것은 정확히 $c$가 홀수인 정수일 때이다. $a$를 $-a$로 바꾸면 $c$는 $-c$가 되고, $c$가 홀수인 정수인 것과 $-c$가 그런 것은 같은 말이다.

**2.** $\alpha = 4$, $a = 2$, $\beta = 4$, $\gamma = c$이므로 $\dfrac{1}{2}\left(c - \dfrac{16}{16}\right) = \dfrac{c - 1}{2}$이다. 이것이 홀수인 것은 정확히 $c - 1$을 $4$로 나눈 나머지가 $2$일 때, 곧 $c$를 $4$로 나눈 나머지가 $3$일 때이다.

$c = 3$이면 $u = 2z + 1$이 $u' + u^2 = 2 + 4z^2 + 4z + 1 = 4z^2 + 4z + 3$을 만족하므로 $y = \exp(z^2 + z)$가 해이다.
:::

:::exercise[$z^z$은 어떤 체 위에서 대수적이 아닌가]
$K$는 표수가 $0$인 미분체이고, $t$는 $K$의 어떤 미분 확대체의 원소로서 $K$ 위에서 초월적이며 어떤 $a \in K$에 대하여 $t' = a$이거나 $t' = at$라 하자. $v$는 $K(t)$의 무한대의 값매김이다.

1. $f \in K(t)$, $f \ne 0$이고 $v(f) < 0$이면, $K(t)$의 어떤 유한 확대에도 $y' = fy$인 $y \ne 0$이 없음을 보여라.
2. $B = B(1, 1)$ 위의 함수 $\exp(z\operatorname{Log} z)$는 $\mathbb{C}(z)(\operatorname{Log} z)$ 위에서 대수적이 아님을 보여라.
3. 정함수 $\exp(\exp(z))$는 $\mathbb{C}(z)(\exp(z))$ 위에서 대수적이 아님을 보여라.
:::

:::solution
**1.** $L$이 $K(t)$의 유한 확대이고 $y \in L$, $y \ne 0$, $y' = fy$라 하자. $w$를 [[derivations-and-valuations|무한대의 값매김과 미분]]의 (2)의 값매김이라 하면, [[extension-of-a-discrete-valuation-ring|유한 확대로 늘인 이산 값매김환]]의 (3)에 의해 $w(f) = e\,v(f)$이고 $e \ge 1$이므로 $w(f) < 0$이다. $y' = fy \ne 0$이고
$$
w(y') = w(f) + w(y) < w(y)
$$
이다. 이것은 앞의 항목의 (2)의 $w(y') \ge w(y)$에 모순이다.

**2.** $K = \mathbb{C}(z)$, $t = \operatorname{Log} z$라 하자. $t' = \dfrac{1}{z}$이고, [[differential-galois-group-examples|미분 갈루아 군의 계산]]의 (3)의 (iii)에 의해 $\dfrac{1}{z}$은 $K$의 원소의 미분이 아니므로 [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]의 (3)의 (i)에 의해 $t$는 $K$ 위에서 초월적이다. $y = \exp(zt)$이면 $y' = (t + 1)y$이고, 무한대의 값매김과 미분의 (1)의 (i)에 의해 $v(t + 1) = -1$이다. $y$가 $K(t)$ 위에서 대수적이면 $K(t)(y)$는 $K(t)$의 유한 확대이면서 $\operatorname{Mer}(B)$의 미분 부분체이므로 1에 모순이다.

**3.** $K = \mathbb{C}(z)$, $t = \exp(z)$라 하자. $t' = t$이다. 미분 갈루아 군의 계산의 (2)의 (i)에 의해 $y' = y$의 군은 무한하므로 그 (1)의 (ii)의 경우가 아니고, (1)의 (i)에 의해 $t$는 $K$ 위에서 초월적이다. $y = \exp(\exp(z))$는 $y' = ty$를 만족하고 $v(t) = -1$이다. $y$가 $K(t)$ 위에서 대수적이면 $K(t)(y)$는 $\operatorname{Mer}(\mathbb{C})$의 미분 부분체인 유한 확대이므로 1에 모순이다.
:::

:::exercise[삼계 방정식의 리우빌 해]
$r \in \mathbb{C}[z]$, $r \ne 0$이라 하고 방정식 $y''' = ry$를 생각하자.

1. $E$가 $\mathbb{C}(z)$의 미분 확대체이고 $y \in E$, $y \ne 0$, $u = \dfrac{y'}{y}$라 하자. $y''' = ry$인 것은 정확히 $u^3 + 3uu' + u'' = r$일 때임을 보여라.
2. $y''' = ry$가 $\mathbb{C}(z)$ 위에서 $0$ 아닌 리우빌 해를 가지면, $u^3 + 3uu' + u'' = r$인 $u \in \mathbb{C}(z)$가 있음을 보여라.
3. $\deg r$이 $3$의 배수가 아니면 $y''' = ry$는 $0$ 아닌 리우빌 해를 갖지 않음을 보여라. 특히 $y''' = zy$가 그렇다.
4. $r = z^3 + 3z$일 때 $0$ 아닌 리우빌 해를 하나 구하라.
:::

:::solution
**1.** $y' = uy$이므로 $y'' = (u' + u^2)y$이고
$$
\begin{aligned}
y''' &= (u'' + 2uu')y + (u' + u^2)uy \\
&= (u'' + 3uu' + u^3)y
\end{aligned}
$$
이다. $y \ne 0$이므로 $y''' = ry$는 $u^3 + 3uu' + u'' = r$과 같은 말이다.

**2.** *대수적인 해.* 리우빌 확대 $L$ 안에 $0$ 아닌 해 $y$가 있으면 $u = \dfrac{y'}{y} \in L$은
$$
u^3 = r - 3uu' - u''
$$
을 만족한다. 오른쪽은 $Q = r - 3Y_0Y_1 - Y_2$에 $u, u', u''$을 넣은 것이고 $Q$의 전체 차수는 $2$ 이하로 $3$보다 작다. [[rosenlicht-theorem-on-liouvillian-solutions|로젠리히트의 정리]]의 (2)에 의해 $\mathbb{C}(z)$의 어떤 유한 확대 $L_1$ 안에 이 방정식의 해 $u_1$이 있다.

*원판 위의 함수로.* [[holomorphic-roots-of-polynomials|계수가 정칙인 다항식의 정칙인 근]]의 (3)에 의해, 열린 공 $B$와 $\mathbb{C}(z)$의 원소를 $B$로 제한한 것으로 보내는 환 준동형 $L_1 \to \operatorname{Mer}(B)$가 있다. [[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (3)에 의해 이것은 미분과 교환한다. $u_1$의 상을 $u_2$라 하면 $u_2$는 같은 방정식을 만족하고 $\mathbb{C}(z)$ 위에서 대수적이다. [[field-of-meromorphic-functions|유리형 함수의 체]]의 (5)에 의해 $B$를 줄여 $u_2$가 $B$에서 정칙이라고 해도 된다.

*평면 전체로.* [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (5)에 의해 $B$ 위에 $H' = u_2$인 정칙함수 $H$가 있다. $y_2 = \exp \circ H$는 값 $0$을 갖지 않고 $\dfrac{y_2'}{y_2} = u_2$이므로 1에 의해 $B$에서 $y_2''' = ry_2$이다. $r$은 정함수이므로 [[linear-equations-on-a-disk|원판 위의 선형 미분방정식]]의 (4)의 (ii)에 의해 $B$에서 $y_2$와 같은 정함수 해 $y_3$이 있다. $y_3 \ne 0$이므로 $u_3 = \dfrac{y_3'}{y_3} \in \operatorname{Mer}(\mathbb{C})$이고, $B$에서 $u_3 = u_2$이며 1에 의해 $u_3$은 방정식을 만족한다.

*유리함수이다.* $\mathbb{C}(z)$의 원소를 계수로 하는 $0$이 아닌 다항식 $P$가 $P(u_2) = 0$을 만족한다고 하자. $P(u_3)$은 $B$에서 $0$이고, 제한 $\operatorname{Mer}(\mathbb{C}) \to \operatorname{Mer}(B)$는 단사이므로(유리형 함수의 체의 (3)) $P(u_3) = 0$이다. 곧 $u_3$은 $\mathbb{C}(z)$ 위에서 대수적이고, [[riccati-equation-and-liouvillian-solutions|리카티 방정식과 리우빌 해]]의 (3)에 의해 $u_3 \in \mathbb{C}(z)$이다.

**3.** $0$ 아닌 리우빌 해가 있다고 하자. 2의 $u \in \mathbb{C}(z)$를 잡는다. $r \ne 0$이므로 $u \ne 0$이다. [[derivations-and-valuations|무한대의 값매김과 미분]]을 $K = \mathbb{C}$, $t = z$, $t' = 1$에 쓰고 $\nu = -v(u)$라 하자. $\nu$는 $u$의 분자의 차수에서 분모의 차수를 뺀 것이고, $v(r) = -\deg r$이다. 그 (1)의 (ii)에 의해 $u'$과 $u''$은 $0$이거나 $v$의 값이 $-\nu$ 이상이다. 따라서
$$
\begin{aligned}
v(u^3) &= -3\nu, \\
v(3uu') &\ge -2\nu, \\
v(u'') &\ge -\nu
\end{aligned}
$$
이다(뒤의 둘은 그 항이 $0$이 아닐 때).
- $\nu \ge 1$이면 $-3\nu$가 나머지보다 작으므로 $v(r) = -3\nu$이고 $\deg r = 3\nu$이다.
- $\nu = 0$이면 모든 항의 $v$의 값이 $0$ 이상이므로 $\deg r \le 0$이고 $\deg r = 0$이다.
- $\nu \le -1$이면 모든 항의 $v$의 값이 $1$ 이상이므로 $v(r) \ge 1$이다. $r$은 $0$이 아닌 다항식이라 $v(r) \le 0$이므로 모순이다.

어느 경우든 $\deg r$은 $3$의 배수이다. $\deg z = 1$이므로 $y''' = zy$는 $0$ 아닌 리우빌 해를 갖지 않는다.

**4.** $u = z$로 두면 $u^3 + 3uu' + u'' = z^3 + 3z$이다. 1에 의해 $y = \exp\left(\dfrac{z^2}{2}\right)$이 해이고, $\dfrac{y'}{y} = z \in \mathbb{C}(z)$이므로 $y$는 $\mathbb{C}(z)$의 리우빌 확대 $\mathbb{C}(z)(y)$의 원소이다.
:::

:::exercise[상삼각행렬의 군이 나오는 방정식]
$K = \mathbb{C}(z)$, $z' = 1$이다. $g = \exp\left(\dfrac{z^2}{2}\right)$이라 하고, $\eta$를 $\eta' = \exp(-z^2)$, $\eta(0) = 0$인 정함수라 하자. $E = K(g, \eta) \subseteq \operatorname{Mer}(\mathbb{C})$이다.

1. $E$가 $K$ 위의 $y'' = (z^2 + 1)y$의 피카르–베시오 확대이고 $F = \begin{pmatrix} g & g\eta \\ g' & (g\eta)' \end{pmatrix}$이 $E$를 생성하는 기본해 행렬임을 보여라.
2. $\Gamma_F = \left\{\begin{pmatrix} c & b \\ 0 & c^{-1} \end{pmatrix} : c \in \mathbb{C}^{\times},\ b \in \mathbb{C}\right\}$임을 보여라.
3. $\Gamma_F$의 대각행렬 전체에 대응하는 $\operatorname{Aut}^{\delta}(E/K)$의 부분군을 $D$라 하자. $g^2\eta \in E^D$임을 보이고, $\sigma(E^D) \ne E^D$인 $\sigma \in \operatorname{Aut}^{\delta}(E/K)$를 하나 찾아라.
:::

:::solution
**1.** $g' = zg$이고 $g'' = (z^2 + 1)g$이다. $\eta' = g^{-2}$, $\eta'' = -2zg^{-2}$이므로
$$
\begin{aligned}
(g\eta)'' &= g''\eta + 2g'\eta' + g\eta'' \\
&= (z^2 + 1)g\eta \\
&\quad + 2zg^{-1} - 2zg^{-1} \\
&= (z^2 + 1)g\eta
\end{aligned}
$$
이다. $\det F = g(g\eta)' - g'g\eta = g^2\eta' = 1$이므로 $F$는 기본해 행렬이다. $g' = zg$, $(g\eta)' = zg\eta + g^{-1}$이므로 $K(F) = K(g, \eta) = E$이고, $\operatorname{Const}(\operatorname{Mer}(\mathbb{C})) = \mathbb{C}$이므로 [[picard-vessiot-extension|피카르–베시오 확대]]의 (1)에 의해 결론을 얻는다.

**2.** *(이 꼴이다.)* $\sigma \in \operatorname{Aut}^{\delta}(E/K)$라 하자. $\sigma(g)' = z\sigma(g)$이므로 [[differential-constants|미분 상수]]의 (4)에 의해 $\sigma(g) = cg$, $c \in \mathbb{C}^{\times}$이다. $\sigma(\eta)' = \sigma(g)^{-2} = c^{-2}\eta'$이므로 $\sigma(\eta) = c^{-2}\eta + b_0$, $b_0 \in \mathbb{C}$이다. 따라서 $\sigma(g\eta) = c^{-1}g\eta + cb_0g$이고
$$
\sigma(F) = F\begin{pmatrix} c & cb_0 \\ 0 & c^{-1} \end{pmatrix}
$$
이다.

*($c$는 무엇이든 된다.)* $M = K(g)$는 $K$ 위의 $y' = zy$의 피카르–베시오 확대이다. 자연수 $m$과 $u \in K$, $u \ne 0$이 $\dfrac{u'}{u} = mz$를 만족한다고 하자. [[derivations-and-valuations|무한대의 값매김과 미분]]의 (1)의 (ii)에 의해 $\dfrac{u'}{u}$의 무한대의 값매김은 $0$ 이상인데 $mz$의 값매김은 $-1$이므로 모순이다. [[differential-galois-group-examples|미분 갈루아 군의 계산]]의 (1)의 (i)에 의해 모든 $c \in \mathbb{C}^{\times}$에 대하여 $\tau(g) = cg$인 $\tau \in \operatorname{Aut}^{\delta}(M/K)$가 있다. $M$은 중간 미분체이므로 [[normal-subgroups-in-differential-galois-theory|미분 갈루아 대응과 정규부분군]]의 (2)에 의해 $\tau$는 $\operatorname{Aut}^{\delta}(E/K)$의 원소로 늘어난다.

*($b$는 무엇이든 된다.)* $u' = \exp(-z^2)$인 $u \in M$이 있다고 하자. $M$의 원소는 $\mathbb{C}$ 위의 [[elementary-function-on-a-region|초등함수]]이므로 $\exp(-z^2)$이 초등적인 원시함수를 갖는다. [[integrals-of-rational-function-times-exponential|유리함수와 지수의 곱의 적분]]의 (2)에 의해 $1 = a' - 2za$인 $a \in \mathbb{C}(z)$가 있고, 그 (5)에 의해 $a$는 $0$이 아닌 다항식이다. 그러면 오른쪽의 차수는 $\deg a + 1 \ge 1$이므로 모순이다. 따라서 그런 $u$는 없고, 미분 갈루아 군의 계산의 (3)의 (ii)를 $M$ 위의 $E = M(\eta)$에 쓰면 모든 $b \in \mathbb{C}$에 대하여 $g$를 고정하고 $\eta$를 $\eta + b$로 보내는 자기동형이 있다. 그 행렬은 $\begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix}$이다.

첫째 결과로 $\begin{pmatrix} c & b_1 \\ 0 & c^{-1} \end{pmatrix} \in \Gamma_F$인 $b_1$이 있고
$$
\begin{aligned}
&\begin{pmatrix} c & b_1 \\ 0 & c^{-1} \end{pmatrix}\begin{pmatrix} 1 & b' \\ 0 & 1 \end{pmatrix} \\
&\quad = \begin{pmatrix} c & cb' + b_1 \\ 0 & c^{-1} \end{pmatrix}
\end{aligned}
$$
이므로 $b'$을 알맞게 잡으면 모든 $c$, $b$의 행렬이 나온다.

**3.** $\operatorname{diag}(c, c^{-1})$에 대응하는 $\sigma$는 2의 식에서 $b_0 = 0$인 것이므로 $\sigma(g) = cg$, $\sigma(\eta) = c^{-2}\eta$이고
$$
\sigma(g^2\eta) = c^2g^2 \cdot c^{-2}\eta = g^2\eta
$$
이다. 곧 $g^2\eta \in E^D$이다.

$\sigma$를 $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$에 대응하는 자기동형이라 하면 $\sigma(g) = g$, $\sigma(\eta) = \eta + 1$이고 $\sigma(g^2\eta) = g^2\eta + g^2$이다. 이것이 $E^D$의 원소라면 $g^2 \in E^D$인데, $\operatorname{diag}(2, 2^{-1})$은 $g^2$을 $4g^2$으로 보내므로 모순이다. 따라서 $\sigma(E^D) \ne E^D$이다. $D$는 $X_{1,2} = X_{2,1} = 0$과 $\det X = 1$로 정해지므로 자리스키 닫힌 부분군이지만, 미분 갈루아 대응과 정규부분군의 (1)에 의해 정규부분군이 아니다.
:::

:::exercise[에어리 방정식의 두 해]
$K = \mathbb{C}(z)$, $z' = 1$이고 $E$는 $K$ 위의 에어리 방정식 $y'' = zy$의 피카르–베시오 확대, $F = \begin{pmatrix} y_1 & y_2 \\ y_1' & y_2' \end{pmatrix}$은 $E$를 생성하는 기본해 행렬이다. $G = \operatorname{Aut}^{\delta}(E/K)$이고 $L = K(y_1, y_1')$이라 하자.

1. $\operatorname{Aut}^{\delta}(E/L)$에 대응하는 $\Gamma_F$의 부분군을 구하라.
2. $y_1, y_1', y_2$가 $K$ 위에서 대수적으로 독립이고 $E = K(y_1, y_1', y_2)$임을 보여라.
3. $\sigma(L) \ne L$인 $\sigma \in G$를 찾아라.
4. $E$의 원소 가운데 $K$ 위에서 대수적인 것은 $K$의 원소뿐임을 보여라.
:::

:::solution
[[airy-differential-galois-group|에어리 방정식의 미분 갈루아 군]]의 (2)에 의해 $\Gamma_F = SL_2(\mathbb{C})$이다. $g \in \Gamma_F$이면 $\sigma_g(F) = Fg$이다. $y_1'' = zy_1$이므로 $L$은 $E$의 미분 부분체이다.

**1.** $\sigma_g$가 $L$의 원소를 모두 고정하는 것은 정확히 $F$의 첫째 열을 고정할 때이다. $Fg$의 첫째 열은 $F$에 $g$의 첫째 열을 곱한 것이고 $F$는 가역이므로, 이것은 $g$의 첫째 열이 $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$이라는 것과 같다. $\det g = 1$이므로 구하는 부분군은
$$
\left\{\begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix} : b \in \mathbb{C}\right\}
$$
이다.

**2.** 앞의 항목의 (3)에 의해 $y_1$과 $y_1'$은 $K$ 위에서 대수적으로 독립이다. [[picard-vessiot-extension|피카르–베시오 확대]]의 (3)에 의해 $E$는 $L$ 위의 피카르–베시오 확대이고 $\operatorname{Const}(L) = \mathbb{C}$이다. 1의 자기동형은 $y_2$를 $by_1 + y_2$로 보내고 $y_1 \ne 0$이므로 $y_2$의 $\operatorname{Aut}^{\delta}(E/L)$에 의한 궤도는 무한하다. [[fixed-field-of-the-differential-galois-group|미분 갈루아 군의 고정체]]의 (4)에 의해 $y_2$는 $L$ 위에서 초월적이다.

$f(y_1, y_1', y_2) = 0$인 $K$ 계수의 다항식 $f$가 있다고 하자. $f = \sum_j f_j(X_1, X_2)X_3^j$로 쓰면 $\sum_j f_j(y_1, y_1')y_2^j = 0$이고 계수는 $L$의 원소이므로 모든 $f_j(y_1, y_1') = 0$이다. $y_1, y_1'$이 대수적으로 독립이므로 모든 $f_j = 0$이고 $f = 0$이다.

$\det F = y_1y_2' - y_1'y_2$는 [[differential-galois-group|미분 갈루아 군]]의 (5)에 의해 $\mathbb{C}$의 원소이므로 $y_2' = \dfrac{\det F + y_1'y_2}{y_1} \in K(y_1, y_1', y_2)$이다. 따라서 $E = K(F) = K(y_1, y_1', y_2)$이다.

**3.** $g = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \in SL_2(\mathbb{C})$이면 $Fg$의 첫째 열은 $F$의 둘째 열이므로 $\sigma_g(y_1) = y_2$이다. 2에 의해 $y_2 \notin L$이므로 $\sigma_g(L) \ne L$이다.

**4.** $x \in E$가 $K$ 위에서 대수적이라 하자. 미분 갈루아 군의 고정체의 (4)에 의해 $x$의 $G$에 의한 궤도는 유한집합이다. 그 원소의 개수를 $N$이라 하자. $h \in G$는 궤도의 원소를 서로 바꾸고, 원소가 $N$개인 집합의 치환을 $N!$번 거듭하면 항등함수이므로([[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)) $h^{N!}$은 $x$를 고정한다.

$b \in \mathbb{C}$에 대하여
$$
U(b) = \begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix}, \quad V(b) = \begin{pmatrix} 1 & 0 \\ b & 1 \end{pmatrix}
$$
로 쓰면 $U(b) = U\left(\dfrac{b}{N!}\right)^{N!}$이고 $V(b)$도 그렇다. 따라서 모든 $U(b)$와 $V(b)$에 대응하는 자기동형은 $x$를 고정한다.

이 행렬들은 $SL_2(\mathbb{C})$를 생성한다. $g = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$, $ps - qr = 1$이라 하자. $r \ne 0$이면
$$
g = U\left(\frac{p - 1}{r}\right)V(r)\,U\left(\frac{s - 1}{r}\right)
$$
이다. 오른쪽의 곱은 첫째 열이 $\begin{pmatrix} p \\ r \end{pmatrix}$이고 $(2, 2)$ 성분이 $s$이며 행렬식이 $1$이므로 $(1, 2)$ 성분도 $\dfrac{ps - 1}{r} = q$이다. $r = 0$이면 $p \ne 0$이고 $V(1)g$의 $(2, 1)$ 성분은 $p$이므로 앞의 경우에 의해 $V(1)g$가, 따라서 $g = V(-1)V(1)g$도 $U$와 $V$의 곱이다.

그러므로 $G$의 모든 원소가 $x$를 고정하고, 미분 갈루아 군의 고정체의 (3)에 의해 $x \in K$이다.
:::
