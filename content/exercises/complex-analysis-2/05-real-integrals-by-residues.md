---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 Residue theorem, Exercise 5.3.9 (p.136) — 문제 '모든 근에서의 유수의 합'과 같은 발상(출처는 |z| > R 위의 정칙함수의 ∞ 에서의 유수를 정의하고, (b)에서 유한 개의 고립 특이점만 가진 함수의 모든 유수와 ∞ 에서의 유수의 합이 0 임을 보이게 한다)"
  - ref: beck-first-course-complex-analysis
    loc: "9장 연습문제, source/exercises-chap9.ptx:339–358 — 문제 '$x\\sin x$를 사차식으로 나눈 함수의 이상적분'과 같은 종류(출처는 p(x)cos(x)/q(x) 의 이상적분을 유수로 구하는 조건과 공식을 찾게 하고 sin(x)/(1 + x⁴) 의 이상적분을 계산하게 한다)"
added: 2026-12-08
---

:::exercise[$\cos^2 t \sin^2 t$와 $\cos(4t)$를 곱한 것의 적분]
[[circle-integral-as-trigonometric-integral|단위원 위의 적분과 삼각함수의 적분]]으로 다음 두 적분을 구하라.
$$
\begin{gathered}
\int_0^{2\pi} \cos^2 t\,\sin^2 t\,dt, \\
\int_0^{2\pi} \cos^2 t\,\sin^2 t\,\cos(4t)\,dt
\end{gathered}
$$
:::

:::solution
"단위원 (n)"은 [[circle-integral-as-trigonometric-integral|단위원 위의 적분과 삼각함수의 적분]]의 번호이다. $S = \mathbb{C} - \{0\}$으로 둔다.

$t$가 실수이고 $z = \exp(it)$이면 단위원 (2)에 의해 $\iota(\cos t) = (z + z^{-1})/2$, $\iota(\sin t) = (z - z^{-1})/(2i)$, $\iota(\cos(4t)) = (z^4 + z^{-4})/2$이다. $\iota$는 곱을 지키므로([[complex-field|복소수체]]의 (2))
$$
\begin{aligned}
\iota(\cos t \sin t) &= \frac{(z + z^{-1})(z - z^{-1})}{4i} \\
&= \frac{z^2 - z^{-2}}{4i}
\end{aligned}
$$
이고, $(4i)^2 = -16$이므로
$$
\iota(\cos^2 t \sin^2 t) = -\frac{z^4 - 2 + z^{-4}}{16}
$$
이다. 여기서 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)로 $z^m z^n = z^{m+n}$을 썼다.

**첫째 적분.** $F(z) = -(z^4 - 2 + z^{-4})/16$으로 두면 $F : S \to \mathbb{C}$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3), (4)에 의해 연속이고 따라서 $\mathbb{T}$ 위에서 연속이며, 모든 $t$에서 $F(\exp(it)) = \iota(\cos^2 t \sin^2 t)$이다. $S$의 $z$에서
$$
\frac{F(z)}{iz} = -\frac{1}{16i}\bigl(z^3 - 2z^{-1} + z^{-5}\bigr)
$$
이다. [[integrals-over-circles|원 경로 위의 적분]]의 (1)($a = 0$, $r = 1$)에 의해 $z^3$, $z^{-5}$의 적분은 $0$이고 $z^{-1}$의 적분은 $2\pi i$이므로, [[path-integral|경로 적분]]의 (1)(선형성)에 의해
$$
\int_{\gamma_{0,1}} \frac{F(z)}{iz}\,dz = -\frac{1}{16i}(-2)(2\pi i) = \frac{\pi}{4}
$$
이다. 단위원 (3)에 의해 $\iota\bigl(\int_0^{2\pi} \cos^2 t \sin^2 t\,dt\bigr) = \iota(\pi/4)$이고, $\iota$는 단사이므로 첫째 적분은 $\pi/4$이다.

**둘째 적분.** 같은 방법으로
$$
\begin{aligned}
&\iota(\cos^2 t \sin^2 t \cos(4t)) \\
&\quad = -\frac{(z^4 - 2 + z^{-4})(z^4 + z^{-4})}{32} \\
&\quad = -\frac{z^8 - 2z^4 + 2 - 2z^{-4} + z^{-8}}{32}
\end{aligned}
$$
이다. 마지막 식을 $F(z)$로 두면 $F(z)/(iz)$는 $-\frac{1}{32i}$에 $z^7$, $-2z^3$, $2z^{-1}$, $-2z^{-5}$, $z^{-9}$의 합을 곱한 것이고, 지수가 $-1$인 항은 $2z^{-1}$뿐이다. 따라서
$$
\int_{\gamma_{0,1}} \frac{F(z)}{iz}\,dz = -\frac{1}{32i} \cdot 2 \cdot 2\pi i = -\frac{\pi}{8}
$$
이고, 단위원 (3)에 의해 둘째 적분은 $-\pi/8$이다.
:::

:::exercise[코사인의 곱의 적분이 0 이 되는 경우]
$j$, $k$가 $0$ 이상인 정수일 때
$$
\begin{aligned}
&\int_0^{2\pi} \cos(jt) \cos(kt)\,dt \\
&\quad =
\begin{cases}
0 & (j \ne k), \\
\pi & (j = k \ge 1), \\
2\pi & (j = k = 0)
\end{cases}
\end{aligned}
$$
임을 [[circle-integral-as-trigonometric-integral|단위원 위의 적분과 삼각함수의 적분]]으로 보여라.
:::

:::solution
"단위원 (n)"은 [[circle-integral-as-trigonometric-integral|단위원 위의 적분과 삼각함수의 적분]]의 번호이다. $S = \mathbb{C} - \{0\}$에서
$$
F(z) = \frac{(z^j + z^{-j})(z^k + z^{-k})}{4}
$$
로 두면 $F$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3), (4)에 의해 연속이다. 단위원 (2)에 의해 $z = \exp(it)$이면 $\iota(\cos(jt)) = (z^j + z^{-j})/2$이고 $\iota(\cos(kt)) = (z^k + z^{-k})/2$이므로 $F(\exp(it)) = \iota(\cos(jt)\cos(kt))$이다.

[[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)로 전개하면 $S$의 $z$에서
$$
\begin{aligned}
\frac{F(z)}{iz} = \frac{1}{4i}\bigl(&z^{j+k-1} + z^{j-k-1} \\
&+ z^{k-j-1} + z^{-j-k-1}\bigr)
\end{aligned}
$$
이다. [[integrals-over-circles|원 경로 위의 적분]]의 (1)($a = 0$, $r = 1$)에 의해 $z^{e-1}$의 $\gamma_{0,1}$ 위의 적분은 $e = 0$이면 $2\pi i$, $e \ne 0$이면 $0$이다. 네 지수 $e = j + k$, $j - k$, $k - j$, $-j - k$ 가운데 $0$인 것의 개수를 $N$이라 하면, [[path-integral|경로 적분]]의 (1)에 의해
$$
\int_{\gamma_{0,1}} \frac{F(z)}{iz}\,dz = \frac{1}{4i} \cdot N \cdot 2\pi i = \frac{N\pi}{2}
$$
이다. $N$을 센다.

- $j \ne k$이면 $j - k \ne 0$, $k - j \ne 0$이다. 또 $j$, $k$는 $0$ 이상이고 둘 다 $0$은 아니므로 $j + k \ge 1$이고 $-j - k \le -1$이다. 따라서 $N = 0$이다.
- $j = k \ge 1$이면 $j - k = k - j = 0$이고 $j + k = 2j \ge 2$, $-j - k \le -2$이다. 따라서 $N = 2$이다.
- $j = k = 0$이면 네 지수가 모두 $0$이므로 $N = 4$이다.

단위원 (3)에 의해 $\iota\bigl(\int_0^{2\pi} \cos(jt)\cos(kt)\,dt\bigr) = \iota(N\pi/2)$이고 $\iota$는 단사이므로([[complex-field|복소수체]]의 (2)) 적분은 차례로 $0$, $\pi$, $2\pi$이다.
:::

:::exercise[모든 근에서의 유수의 합]
$P$, $Q$를 복소 다항함수라 하고, $Q$는 영함수가 아니며 $P$가 영함수이거나 $\deg Q \ge \deg P + 2$라 하자. $Q$의 근 전체의 집합 $Z$가 유한집합이고 그 원소를 서로 다르게 늘어놓은 열이 $w_1, \dots, w_m$이라 하자. $P/Q$는 $z$에서의 값이 $P(z)/Q(z)$인 함수 $\mathbb{C} - Z \to \mathbb{C}$이다.

1. $\sum_{j=1}^{m} \operatorname{Res}(P/Q, w_j) = 0$임을 보여라.
2. [[improper-integrals-of-rational-functions|유리함수의 이상적분]]의 (3)의 가정에서, $Z_- = \{w \in Z : \operatorname{Im} w < 0\}$의 원소를 서로 다르게 늘어놓은 열을 $v_1, \dots, v_l$이라 하면
   $$
   \begin{aligned}
   &\iota\Bigl(\int_{-\infty}^{\infty} \frac{p(x)}{q(x)}\,dx\Bigr) \\
   &\quad = -2\pi i \sum_{j=1}^{l} \operatorname{Res}\Bigl(\frac{P}{Q}, v_j\Bigr)
   \end{aligned}
   $$
   임을 보여라.
3. $P(z) = z^2$, $Q(z) = z^3 - z$이면 $Z = \{0, 1, -1\}$이고 세 유수의 합이 $1$임을 보여라. 곧 차수의 차가 $1$이면 (1)의 결론이 성립하지 않을 수 있다.
:::

:::solution
**(1)** [[decay-of-polynomial-quotients|다항함수의 몫의 어림]]의 (3)을 $m = 2$로 쓰면 실수 $R_0 \ge 1$과 $C \ge 0$이 있어 $|z| \ge R_0$인 모든 $z$에서 $Q(z) \ne 0$이고 $|P(z)/Q(z)| \le C/|z|^2$이다. 따라서 모든 $w_j$에서 $|w_j| < R_0$이다. $P/Q$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)와 (4)의 (iii)에 의해 $\mathbb{C} - Z$ 위의 정칙함수이다. $S = \sum_{j=1}^{m} \operatorname{Res}(P/Q, w_j)$로 둔다.

$R \ge R_0$인 실수 $R$을 잡자. $Z$의 모든 점은 $B(0, R)$에 있고 원 $|z| = R$ 위에 없으므로 [[residue-theorem-on-circles|원 위의 유수 정리]]의 (1)($G = \mathbb{C}$, $a = 0$, $r = R$)에 의해 $\int_{\gamma_{0,R}} P/Q = 2\pi i S$이다. $\gamma_{0,R}$의 상의 점 $z$는 $|z| = R \ge R_0$이므로 $|P(z)/Q(z)| \le C/R^2$이고, [[length-of-path-and-ml-inequality|경로의 길이와 적분의 어림]]의 (1)에 의해 $\ell(\gamma_{0,R}) = 2\pi R$이므로 같은 항목의 (2)의 (i)(ML 부등식)에 의해
$$
\begin{aligned}
2\pi|S| &= \Bigl|\int_{\gamma_{0,R}} \frac{P}{Q}\Bigr| \\
&\le \frac{C}{R^2} \cdot 2\pi R = \frac{2\pi C}{R}
\end{aligned}
$$
이다([[modulus-of-complex-number|복소수의 절댓값]]의 (3)과 (5)로 $|2\pi i S| = 2\pi|S|$). 곧 $R \ge R_0$인 모든 $R$에서 $|S| \le C/R$이다.

$S \ne 0$이라 하자. $C = 0$이면 $R = R_0$에서 $|S| \le 0$이 되어 어긋난다. $C > 0$이면 $R = \max\{R_0,\ 2C/|S|\}$로 잡아 $|S| \le C/R \le C \cdot |S|/(2C) = |S|/2$를 얻고, $0 < |S|$이므로 어긋난다. 따라서 $S = 0$이다.

**(2)** [[improper-integrals-of-rational-functions|유리함수의 이상적분]]의 (1)에 의해 $Z$는 유한집합이고 그 점은 모두 허수부가 $0$이 아니며, 같은 항목의 (3)의 가정과 몫의 어림의 (4)에 의해 $P$, $Q$는 (1)의 가정을 만족한다. $Z$는 $Z_+$와 $Z_-$로 서로소하게 나뉘므로, $Z_+$의 원소를 늘어놓은 열 $z_1, \dots, z_n$ 뒤에 $v_1, \dots, v_l$을 이어 붙인 열은 $Z$의 원소를 서로 다르게 늘어놓은 열이다. (1)과 [[complex-finite-sum|복소수의 유한 합]]의 (3)(쪼개기)에 의해
$$
\begin{aligned}
&\sum_{k=1}^{n} \operatorname{Res}\Bigl(\frac{P}{Q}, z_k\Bigr) \\
&\quad = -\sum_{j=1}^{l} \operatorname{Res}\Bigl(\frac{P}{Q}, v_j\Bigr)
\end{aligned}
$$
이다. 이것을 유리함수의 이상적분의 (3)의 식에 넣으면 원하는 식을 얻는다.

**(3)** $z^3 - z = z(z - 1)(z + 1)$이고 체에는 영인자가 없으므로 $Q(z) = 0$인 것은 정확히 $z \in \{0, 1, -1\}$일 때이다. $Q'(z) = 3z^2 - 1$이므로(법칙의 (4)의 (iii)) $Q'(0) = -1$, $Q'(1) = Q'(-1) = 2$로 모두 $0$이 아니다.

$w \in Z$에서 $G_0 = \mathbb{C} - (Z - \{w\})$로 두면, [[residue|유수]]의 약속대로 $\operatorname{Res}(P/Q, w)$는 $P/Q$를 $G_0 - \{w\}$ 위의 함수로 본 유수이다. $G_0$ 위에서 $h = P|_{G_0}$, $q = Q|_{G_0}$에 [[computing-residues|유수의 계산]]의 (4)를 쓰면, 실수 $r > 0$이 있어 $V = B(w, r) \subseteq G_0$이고 $V - \{w\}$ 위의 $h/q$의 유수는 $P(w)/Q'(w)$이다($h(w) = 0$이어도 된다). $V - \{w\}$에서 $h/q$와 $P/Q$의 값은 같으므로 유수의 (2)의 (ii)에 의해 $\operatorname{Res}(P/Q, w) = P(w)/Q'(w)$이다. 따라서
$$
\begin{aligned}
\operatorname{Res}(P/Q, 0) &= 0/(-1) = 0, \\
\operatorname{Res}(P/Q, \pm 1) &= 1/2
\end{aligned}
$$
이고 합은 $1 \ne 0$이다. 여기서 $\deg Q = 3 = \deg P + 1$이므로 (1)의 가정 $\deg Q \ge \deg P + 2$가 성립하지 않는다.
:::

:::exercise[$1/(1 + 3\cos^2 t)$의 적분]
$$
\int_0^{2\pi} \frac{1}{1 + 3\cos^2 t}\,dt = \pi
$$
임을 보여라.
:::

:::solution
"단위원 (n)"은 [[circle-integral-as-trigonometric-integral|단위원 위의 적분과 삼각함수의 적분]]의 번호이다. 모든 실수 $t$에서 $1 + 3\cos^2 t \ge 1 > 0$이므로 $u(t) = (1 + 3\cos^2 t)^{-1}$인 실함수 $u : [0, 2\pi] \to \mathbb{R}$가 정해진다.

$D(z) = 3z^4 + 10z^2 + 3$인 복소 다항함수 $D$와 $U = \{z \in \mathbb{C} : D(z) \ne 0\}$을 두자. $t$가 실수이고 $z = \exp(it)$이면 단위원 (2)에 의해 $\iota(\cos t) = (z + z^{-1})/2$이므로
$$
\begin{aligned}
&\iota(1 + 3\cos^2 t) \\
&\quad = 1 + \frac{3(z^2 + 2 + z^{-2})}{4} = \frac{D(z)}{4z^2}
\end{aligned}
$$
이다. 왼쪽은 $0$이 아니므로 $D(z) \ne 0$이고, 따라서 $\mathbb{T} \subseteq U$이다. $F(z) = 4z^2/D(z)$인 함수 $F : U \to \mathbb{C}$는 [[segment-integral-of-polynomial-quotient|실수 선분 위의 경로 적분]]의 (3)에 의해 연속이고, [[complex-field|복소수체]]의 (2)의 (i)에 의해 $F(\exp(it)) = \iota(1 + 3\cos^2 t)^{-1} = \iota(u(t))$이다. 단위원 (3)에 의해
$$
\iota\Bigl(\int_0^{2\pi} u\Bigr) = \int_{\gamma_{0,1}} \frac{F(z)}{iz}\,dz
$$
이다. $U - \{0\}$의 $z$에서 $F(z)/(iz) = -4iz/D(z)$이다. 오른쪽의 값을 갖는 함수 $\varphi : U \to \mathbb{C}$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해 정칙함수이고 $\gamma_{0,1}$의 상 위에서 $F(z)/(iz)$와 값이 같으므로, 경로 적분의 정의에 의해 두 함수의 $\gamma_{0,1}$ 위의 적분은 같다.

$D(z) = (3z^2 + 1)(z^2 + 3)$이므로 $D$의 근은 $z^2 = -1/3$이나 $z^2 = -3$인 점, 곧 $\pm i/\sqrt{3}$과 $\pm i\sqrt{3}$의 네 점이다($z^2 - c^2 = (z - c)(z + c)$와 $(i/\sqrt{3})^2 = -1/3$, $(i\sqrt{3})^2 = -3$). $|\pm i/\sqrt{3}| = 1/\sqrt{3} < 1$이고 $|\pm i\sqrt{3}| = \sqrt{3} > 1$이다. [[residue-theorem-on-circles|원 위의 유수 정리]]의 (2)를 $G = \mathbb{C}$, 네 근의 집합 $Z$, $\varphi$에 쓰면
$$
\begin{aligned}
\int_{\gamma_{0,1}} \varphi = 2\pi i\Bigl(&\operatorname{Res}\bigl(\varphi, \tfrac{i}{\sqrt{3}}\bigr) \\
&+ \operatorname{Res}\bigl(\varphi, -\tfrac{i}{\sqrt{3}}\bigr)\Bigr)
\end{aligned}
$$
이다.

$D'(z) = 12z^3 + 20z = 4z(3z^2 + 5)$이고, $w^2 = -1/3$인 $w$에서 $3w^2 + 5 = 4$이므로 $D'(w) = 16w \ne 0$이다. [[computing-residues|유수의 계산]]의 (4)를 $h(z) = -4iz$, $q = D$에 $G_0 = \mathbb{C} - (Z - \{w\})$ 위에서 쓰고 [[residue|유수]]의 (2)의 (ii)로 옮기면
$$
\operatorname{Res}(\varphi, w) = \frac{-4iw}{16w} = -\frac{i}{4}
$$
이다. 따라서 $\int_{\gamma_{0,1}} \varphi = 2\pi i \cdot (-i/2) = \pi$이고, $\iota(\int_0^{2\pi} u) = \iota(\pi)$이므로 $\iota$가 단사인 것에서 적분은 $\pi$이다.
:::

:::exercise[위 반평면에 근이 둘인 유리함수의 이상적분]
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \frac{x}{(x^2 + 1)(x^2 + 2x + 2)}\,dx \\
&\quad = -\frac{\pi}{5}
\end{aligned}
$$
임을 보여라.
:::

:::solution
"유리함수 (n)"은 [[improper-integrals-of-rational-functions|유리함수의 이상적분]]의 번호이다. $p(x) = x$, $q(x) = (x^2 + 1)(x^2 + 2x + 2)$로 둔다. $x^2 + 2x + 2 = (x + 1)^2 + 1 \ge 1$이고 $x^2 + 1 \ge 1$이므로 모든 실수 $x$에서 $q(x) \ge 1 > 0$이다. $\deg q = 4 \ge 1 + 2 = \deg p + 2$이므로 유리함수 (3)의 가정이 성립한다.

$Q(z) = (z^2 + 1)(z^2 + 2z + 2)$이다. $z^2 + 1 = (z - i)(z + i)$이고 $z^2 + 2z + 2 = (z + 1 - i)(z + 1 + i)$이므로 $Q$의 근은 $i$, $-i$, $-1 + i$, $-1 - i$이고 $Z_+ = \{i, -1 + i\}$이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (2)에 의해
$$
\begin{aligned}
Q'(z) &= 2z(z^2 + 2z + 2) \\
&\quad + (z^2 + 1)(2z + 2)
\end{aligned}
$$
이다. $i^2 + 1 = 0$이고 $(-1 + i)^2 + 2(-1 + i) + 2 = -2i - 2 + 2i + 2 = 0$이므로
$$
\begin{aligned}
Q'(i) &= 2i(1 + 2i) = -4 + 2i, \\
Q'(-1 + i) &= (1 - 2i)(2i) = 4 + 2i
\end{aligned}
$$
이고 둘 다 $0$이 아니다. 유리함수 (4)를 $g = 1$로 쓰면
$$
\begin{aligned}
\operatorname{Res}\Bigl(\frac{P}{Q}, i\Bigr) &= \frac{i}{-4 + 2i} \\
&= \frac{1 - 2i}{10}, \\
\operatorname{Res}\Bigl(\frac{P}{Q}, -1 + i\Bigr) &= \frac{-1 + i}{4 + 2i} \\
&= \frac{-1 + 3i}{10}
\end{aligned}
$$
이다(분모의 켤레를 분자와 분모에 곱해 $i(-4 - 2i)/20$, $(-1 + i)(4 - 2i)/20$로 계산한다). 합은 $i/10$이므로 유리함수 (3)에 의해
$$
\iota\Bigl(\int_{-\infty}^{\infty} \frac{p(x)}{q(x)}\,dx\Bigr) = 2\pi i \cdot \frac{i}{10} = -\frac{\pi}{5}
$$
이고, $\iota$는 단사이므로 적분은 $-\pi/5$이다.
:::

:::exercise[$x\sin x$를 사차식으로 나눈 함수의 이상적분]
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \frac{x\cos x}{(x^2 + 1)(x^2 + 9)}\,dx = 0, \\
&\int_{-\infty}^{\infty} \frac{x\sin x}{(x^2 + 1)(x^2 + 9)}\,dx \\
&\quad = \frac{\pi}{8}\bigl(\exp(-1) - \exp(-3)\bigr)
\end{aligned}
$$
임을 보여라. 두 이상적분이 수렴한다는 것도 보여라.
:::

:::solution
"유리함수 (n)"은 [[improper-integrals-of-rational-functions|유리함수의 이상적분]], "곱한 적분 (n)"은 [[fourier-type-integrals-by-residues|exp(ikx) 를 곱한 적분]]의 번호이다. $p(x) = x$, $q(x) = (x^2 + 1)(x^2 + 9)$로 두면 모든 실수에서 $q(x) \ge 9 > 0$이고 $\deg q = 4 \ge \deg p + 2$이다. 두 피적분함수는 곱한 적분의 $u_1$, $v_1$이므로 곱한 적분 (1)에 의해 두 이상적분은 절대수렴한다.

$Q(z) = (z^2 + 1)(z^2 + 9) = (z - i)(z + i)(z - 3i)(z + 3i)$이므로 $Z_+ = \{i, 3i\}$이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (2)에 의해
$$
\begin{aligned}
Q'(z) &= 2z(z^2 + 9) + 2z(z^2 + 1) \\
&= 4z(z^2 + 5)
\end{aligned}
$$
이므로 $Q'(i) = 16i$, $Q'(3i) = 12i \cdot (-4) = -48i$이다. $g(z) = \exp(iz)$로 두고 유리함수 (4)를 쓰면, $\exp(i \cdot i) = \exp(-1)$, $\exp(i \cdot 3i) = \exp(-3)$이고([[complex-exponential-function|복소 지수함수]]의 (2)에 의해 이것은 실수의 지수함수의 값을 $\iota$로 옮긴 것이다)
$$
\begin{aligned}
\rho_1 &= \frac{\exp(-1) \cdot i}{16i} = \frac{\exp(-1)}{16}, \\
\rho_2 &= \frac{\exp(-3) \cdot 3i}{-48i} = -\frac{\exp(-3)}{16}
\end{aligned}
$$
이다. 곱한 적분 (2)를 $k = 1$로 쓰면
$$
\begin{aligned}
&\iota\Bigl(\int_{-\infty}^{\infty} u_1\Bigr) + \iota\Bigl(\int_{-\infty}^{\infty} v_1\Bigr) i \\
&\quad = 2\pi i(\rho_1 + \rho_2) \\
&\quad = \frac{\pi}{8}\bigl(\exp(-1) - \exp(-3)\bigr) i
\end{aligned}
$$
이다. [[complex-field|복소수체]]의 (4)에 의해 실수부와 허수부를 견주면 $\int_{-\infty}^{\infty} u_1 = 0$이고 $\int_{-\infty}^{\infty} v_1 = \frac{\pi}{8}(\exp(-1) - \exp(-3))$이다.
:::

:::exercise[분모의 아래 어림이 시작되는 반지름]
$Q(z) = z^2 - 3z$인 복소 다항함수 $Q$에 [[decay-of-polynomial-quotients|다항함수의 몫의 어림]]의 (2)를 쓰려 한다. 곧 실수 $R_1 \ge 1$이 다음 조건을 만족하기를 바란다.

> $|z| \ge R_1$인 모든 복소수 $z$에서 $|Q(z)| \ge \tfrac12 |z|^2$이고 $Q(z) \ne 0$이다.

$R_1 \ge 1$인 실수 $R_1$이 이 조건을 만족하는 것은 정확히 $R_1 \ge 6$일 때임을 보여라. 특히 $R_1 = 1$로는 (2)의 결론이 성립하지 않는다.
:::

:::solution
$\deg Q = 2$이고 최고차계수는 $1$이므로 (2)의 결론은 위의 조건이다. $Q(z) = z(z - 3)$이고 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)에 의해 $|Q(z)| = |z|\,|z - 3|$이다.

$R_1 \ge 6$이라 하자. $|z| \ge R_1$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)에 의해 $|z - 3| \ge |z| - 3$이고, $|z| \ge 6$이므로 $|z| - 3 \ge |z|/2$이다. 따라서 $|Q(z)| \ge |z| \cdot |z|/2 = \tfrac12|z|^2$이고, $|z| \ge 6 > 0$이므로 오른쪽이 양수라 $Q(z) \ne 0$이다.

$1 \le R_1 < 6$이라 하자.

- $R_1 \le 3$이면 $z = 3$은 $|z| = 3 \ge R_1$이지만 $Q(3) = 0$이다.
- $3 < R_1 < 6$이면 $z = R_1$을 보자. $|z| = R_1$이고 $|Q(z)| = R_1(R_1 - 3)$이다. $R_1 < 6$이므로 $R_1 - 3 < R_1/2$이고, $R_1 > 0$을 곱하면 $|Q(z)| < \tfrac12 R_1^2 = \tfrac12|z|^2$이다.

어느 경우에도 조건이 성립하지 않는다. 따라서 조건을 만족하는 것은 정확히 $R_1 \ge 6$일 때이다. (2)는 그런 $R_1$이 있다는 것만 말하고, 이 예처럼 $R_1$은 $Q$의 계수에 따라 커질 수 있다.
:::
