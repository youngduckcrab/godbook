---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[법 9에서 4배로 작용하는 두 순환군]
$A = \mathbb{Z}_9$라 하자. $G_3$과 $G_9$가 원소가 각각 $3$개, $9$개인 순환군이고, 두 군의 생성원 $\sigma$가 모두 $\sigma a = 4 \cdot a$로 $A$에 작용한다. $H^1(G_3, A)$와 $H^1(G_9, A)$의 원소의 개수를 구하여라.
:::

:::solution
$4^3 = 64 = 7 \cdot 9 + 1$이므로 $4$배를 세 번 한 것은 $A$의 항등함수이다. 그래서 두 군 모두 이 식으로 $A$에 작용한다. $\sigma a - a = 3 \cdot a$이므로 두 경우 모두
$$
(\sigma - 1)(A) = \{[0], [3], [6]\}
$$
이다. [[first-cohomology-of-a-cyclic-group|순환군의 1차 코호몰로지]]의 (1)에 의해 $H^1$은 노름 사상의 핵을 이 부분군으로 나눈 몫군과 동형이다.

$G_3$에서는
$$
\begin{aligned}
\operatorname{Nm}_{G_3}(a) &= (1 + 4 + 16) \cdot a \\
&= 21 \cdot a = 3 \cdot a
\end{aligned}
$$
이다. $3 \cdot [x] = [0]$인 것은 정확히 $3 \mid x$일 때이므로 핵은 $\{[0], [3], [6]\}$이고, $H^1(G_3, A) = \{0\}$이다.

$G_9$에서는 $\sigma^3$이 자명하게 작용하므로 $\sigma^0, \dots, \sigma^8$의 작용은 $\sigma^0, \sigma^1, \sigma^2$의 작용을 세 번 되풀이한 것이다. 따라서 $\operatorname{Nm}_{G_9}(a) = 3 \cdot (21 \cdot a) = 63 \cdot a = 0$이고 핵은 $A$이다. $|A| = 9$이고 $|(\sigma - 1)(A)| = 3$이므로 $|H^1(G_9, A)| = 3$이다.

가군과 생성원이 하는 일이 같아도 군이 다르면 $H^1$이 다르다. 생성원에서의 값에 붙는 조건이 군의 원소의 개수에 따라 달라지기 때문이다.
:::

:::exercise[부호로 작용하는 대칭군의 교차 준동형]
$S_3$이 $A = \mathbb{Z}_3$에 $ga = \operatorname{sgn}(g) \cdot a$로 작용한다고 하자. $x = (1\ 2\ 3)$, $t = (1\ 2)$라 하면 $S_3$의 원소는 $x^it^j$($0 \le i \le 2$, $0 \le j \le 1$)로 한 가지씩 적히고 $txt^{-1} = x^{-1}$이다.

1. $S_3$에서 $A$로의 교차 준동형을 모두 구하여라.
2. $|H^1(S_3, A)|$를 구하여라.
3. 반직곱 $E = A \rtimes S_3$에서 $A \times \{e\}$의 여부분군은 몇 개이고, $E$의 켤레로 나누면 몇 개의 켤레류가 되며, 켤레류마다 여부분군이 몇 개인가?
:::

:::solution
1. $f$가 교차 준동형이고 $f(x) = u$, $f(t) = v$라 하자. $x$는 자명하게 작용하므로 [[crossed-homomorphism|교차 준동형]]의 (1)에 의해 $f(x^i) = i \cdot u$이고, 따라서
   $$
   f(x^it^j) = i \cdot u + j \cdot v
   $$
   이다($j$는 $0$이나 $1$).

   거꾸로 $u, v \in A$를 어떻게 잡아도 이 식으로 정한 $f$는 교차 준동형이다. 이것을 보이려고 $j, l \in \{0, 1\}$이라 하고, $j + l$을 $2$로 나눈 나머지를 $m$이라 하자. $txt^{-1} = x^{-1}$이므로
   $$
   (x^it^j)(x^kt^l) = x^{i + (-1)^jk}\,t^m
   $$
   이다. $3 \cdot u = 0$이므로 $x$의 지수를 $3$으로 나눈 나머지로 바꾸어도 값의 식은 같다. 따라서 왼쪽 곱에서의 $f$의 값은 $(i + (-1)^jk) \cdot u + m \cdot v$이다. 한편
   $$
   \begin{aligned}
   &f(x^it^j) + (x^it^j)f(x^kt^l) \\
   &\quad = i \cdot u + j \cdot v \\
   &\qquad + (-1)^j(k \cdot u + l \cdot v)
   \end{aligned}
   $$
   이다. $j = 0$이면 $m = l$이고, $j = 1$이면 $m = 1 - l$이므로 어느 경우나 $m = j + (-1)^jl$이다. 두 값은 같다. 그러므로 교차 준동형은 $(u, v)$마다 하나씩 모두 $9$개이다.

2. $a \in A$에 대하여 $(d^0a)(x) = 0$이고 $(d^0a)(t) = -a - a = -2 \cdot a = a$이다. 곧 $B^1(S_3, A)$는 $(u, v) = ([0], a)$인 것 $3$개이다. 따라서 $|H^1(S_3, A)| = 9/3 = 3$이다.

3. [[crossed-homomorphisms-and-complements|교차 준동형과 여부분군]]의 (1)에 의해 여부분군은 $|Z^1(S_3, A)| = 9$개이다. 그 항목의 (3)에 의해 켤레류는 $|H^1(S_3, A)| = 3$개이고, (2)에 의해 $H_f$의 켤레류는 $H_{f + b}$($b \in B^1(S_3, A)$) 전체이므로 켤레류마다 $3$개씩 있다. 두 여부분군이 켤레인 것은 정확히 $u = f(x)$가 같을 때이다.
:::

:::exercise[격자의 90도 회전과 평행이동]
$G$가 $\sigma$가 생성하는 원소가 $4$개인 순환군이고 $A = \mathbb{Z} \oplus \mathbb{Z}$에 $\sigma(a, b) = (-b, a)$로 작용한다고 하자.

1. $H^1(G, A)$의 원소의 개수를 구하여라.
2. 정수 $p$, $q$에 대하여 $f(\sigma) = (p, q)$인 교차 준동형 $f$가 정하는 아핀 작용이 $A$에 고정점을 가질 조건을 구하고, 그 고정점을 적어라.
3. $f(\sigma) = (1, 0)$일 때, $\sigma \ast_f (a, b)$의 식을 좌표가 유리수인 점에 그대로 쓰면 고정점이 하나 있음을 보이고 그 점을 적어라.
:::

:::solution
1. $\sigma^2(a, b) = (-a, -b)$이므로 $(a, b)$와 $\sigma^2(a, b)$의 합은 $0$이고, $\sigma(a, b)$와 $\sigma^3(a, b)$의 합도 $0$이다. 따라서 $\operatorname{Nm}_G$의 값은 모두 $(0, 0)$이고 핵은 $A$이다. 또
   $$
   \begin{aligned}
   &\sigma(a, b) - (a, b) \\
   &\quad = (-a - b,\ a - b)
   \end{aligned}
   $$
   이고 두 성분의 합은 $-2b$이다. 거꾸로 $x + y = 2m$이면 $b = -m$, $a = m - x$로 둘 때 $-a - b = x$, $a - b = 2m - x = y$이다. 따라서 $(\sigma - 1)(A) = \{(x, y) : x + y \text{는 짝수}\}$이다. $A$의 원소를 두 성분의 합의 홀짝으로 나누면 두 잉여류가 되므로 [[first-cohomology-of-a-cyclic-group|순환군의 1차 코호몰로지]]의 (1)에 의해 $|H^1(G, A)| = 2$이다.

2. 1에 의해 모든 $(p, q)$에 대하여 이런 $f$가 하나씩 있다. [[affine-actions-and-fixed-points|아핀 작용과 고정점]]의 (2)에 의해 고정점이 있는 것은 정확히 $f \in B^1(G, A)$일 때, 곧 $(p, q) \in (\sigma - 1)(A)$일 때이고, 이것은 $p + q$가 짝수라는 것이다.

   $\sigma$가 고정하는 점은 $\sigma$의 거듭제곱도 고정하므로 $\sigma \ast_f (a, b) = (a, b)$를 풀면 된다. $-b + p = a$이고 $a + q = b$이므로 $2a = p - q$, $2b = p + q$이다. $p + q$가 짝수이면 $p - q$도 짝수이고, 고정점은
   $$
   \Bigl(\frac{p - q}{2},\ \frac{p + q}{2}\Bigr)
   $$
   하나이다.

3. $\sigma \ast_f (a, b) = (1 - b,\ a)$이다. 유리수 $a$, $b$에서 $1 - b = a$이고 $a = b$인 것은 정확히 $a = b = \frac{1}{2}$일 때이다. 고정점은 $\bigl(\frac{1}{2}, \frac{1}{2}\bigr)$이다. 곧 $\sigma$는 네 격자점을 꼭짓점으로 하는 정사각형의 중심을 도는 90도 회전으로 움직이고, 이 중심은 격자점이 아니다.
:::

:::exercise[중심의 원소로 1차 코호몰로지 없애기]
$G$가 군이고 $z \in Z(G)$이며 $A$가 $G$-가군이라 하자.

1. $f \in Z^1(G, A)$이면 모든 $g \in G$에서
   $$
   z\,f(g) - f(g) = g\,f(z) - f(z)
   $$
   임을 보여라.
2. $a$를 $za - a$로 보내는 함수 $A \to A$가 전단사이면 $H^1(G, A) = \{0\}$임을 보여라. $G$는 무한군이어도 된다.
3. 2에서 $z$가 $G$의 중심에 속한다는 가정을 빼면 결론이 성립하지 않을 수 있음을 보여라.
:::

:::solution
1. $zg = gz$이므로 [[crossed-homomorphism|교차 준동형]]의 조건을 두 가지로 쓰면
   $$
   \begin{aligned}
   f(z) + z\,f(g) &= f(zg) = f(gz) \\
   &= f(g) + g\,f(z)
   \end{aligned}
   $$
   이다. 옮겨 적으면 구하는 등식이다.

2. $w(a) = za - a$로 두자. $w$는 군 준동형이고, $z$가 중심에 속하므로 $w(ga) = zga - ga = g(za - a) = g\,w(a)$이다. $f \in Z^1(G, A)$라 하자. $w$가 전사이므로 $w(b) = f(z)$인 $b \in A$가 있다. 1에 의해
   $$
   \begin{aligned}
   w(f(g)) &= g\,f(z) - f(z) \\
   &= g\,w(b) - w(b) \\
   &= w(gb - b)
   \end{aligned}
   $$
   이다. $w$가 단사이므로 모든 $g$에서 $f(g) = gb - b$이다. 곧 $f = d^0b \in B^1(G, A)$이다.

3. 앞의 문제 "부호로 작용하는 대칭군의 교차 준동형"에서 $G = S_3$, $A = \mathbb{Z}_3$이고 $z = t = (1\ 2)$라 하자. $ta - a = -2 \cdot a = a$이므로 $a$를 $ta - a$로 보내는 함수는 항등함수이고 전단사이다. 그런데 $|H^1(S_3, A)| = 3$이다. $txt^{-1} = x^{-1} \ne x$이므로 $t \notin Z(S_3)$이다.
:::

:::exercise[중심을 고정하는 내부자기동형]
$E$가 군이고 $A = Z(E)$라 하자. $\Gamma$는 [[automorphisms-fixing-an-extension|확대를 고정하는 자기동형]]의 것, 곧 $A$의 원소를 모두 고정하고 모든 $x \in E$에서 $\varphi(x)A = xA$인 $\varphi \in \operatorname{Aut}(E)$ 전체의 군이다.

1. $\operatorname{Inn}(E) \subseteq \Gamma$인 것은 정확히 $E/A$가 아벨군일 때임을 보여라.
2. $E = Q_8$이면 $\Gamma = \operatorname{Inn}(Q_8)$이고 $|\Gamma| = 4$임을 보여라.
3. $E = Q_8$일 때 $|H^1(E/A, A)|$를 구하고, 류가 $0$이 아닌 교차 준동형 $f$에 대응하는 $\varphi_f$가 모두 내부자기동형임을 확인하여라. 그 항목의 (3)의 가정 가운데 무엇이 성립하지 않는가?
:::

:::solution
1. $g \in E$라 하자. $c_g(x) = gxg^{-1}$은 중심의 원소를 모두 고정한다. 따라서 $c_g \in \Gamma$인 것은 정확히 모든 $x \in E$에서 $gxg^{-1}A = xA$일 때이다. 이것은 $E/A$에서 $(gA)(xA)(gA)^{-1} = xA$, 곧 $gA$와 $xA$가 교환된다는 것이다. 이것이 모든 $g$에서 성립하는 것은 정확히 $E/A$가 아벨군일 때이다.

2. $Q_8$의 원소를 [[quaternion-group|사원수군]]의 $a$, $b$로 쓰자. 그 항목의 (5)에 의해 $A = \{e, a^2\}$이고, $E/A$는 원소가 $4$개이다. (4)에 의해 $Q_8$의 모든 원소의 제곱은 $A$에 속하므로 $E/A$의 모든 원소는 $y^2 = eA$를 만족한다. 그러면 $E/A$의 원소 $y$, $z$에서 $yz = (yz)^{-1} = z^{-1}y^{-1} = zy$이므로 $E/A$는 아벨군이다. 1에 의해 $\operatorname{Inn}(Q_8) \subseteq \Gamma$이고, [[automorphism-group-of-a-group|군의 자기동형군]]의 (2)에 의해 $|\operatorname{Inn}(Q_8)| = |E/A| = 4$이다.

   한편 $\varphi \in \Gamma$이면 $\varphi(a) \in aA$이고 $\varphi(b) \in bA$이므로 $(\varphi(a), \varphi(b))$는 많아야 $4$가지이다. 사원수군의 (3)에 의해 $Q_8 = \langle a \rangle \cup \langle a \rangle b$이므로 $\varphi$는 이 두 값으로 정해진다. 따라서 $|\Gamma| \le 4$이고, $\Gamma = \operatorname{Inn}(Q_8)$이다.

3. 확대를 고정하는 자기동형의 (2)에 의해 $H^1(E/A, A) \cong \Gamma/\{c_y : y \in A\}$이다. $A$가 중심이므로 $y \in A$이면 $c_y$는 항등함수이다. 따라서 $|H^1(E/A, A)| = |\Gamma| = 4$이다. 류가 $0$이 아닌 $f$는 $3$개이고, 2에 의해 대응하는 $\varphi_f \in \Gamma$는 모두 내부자기동형이다.

   그 항목의 (3)은 $A$의 모든 원소와 교환되는 $E$의 원소가 $A$의 원소뿐이라고 가정한다. 여기서는 $A$가 중심이므로 $Q_8$의 모든 원소가 그런 원소이고, 가정이 성립하지 않는다.
:::

:::exercise[n배가 전사인 가군]
$G$가 군이고 $A$가 $G$-가군이며, $n$이 자연수이고 $a$를 $n \cdot a$로 보내는 함수 $A \to A$가 전사라 하자. $T = \{a \in A : n \cdot a = 0\}$으로 두고 $\iota : T \to A$를 포함 함수라 하자.

1. $\iota_* : H^1(G, T) \to H^1(G, A)$에 대하여 $\operatorname{Ker} \iota_* \cong A^G/nA^G$이고, $\iota_*$의 상은 $\{\xi \in H^1(G, A) : n \cdot \xi = 0\}$임을 보여라. 여기서 $nA^G = \{n \cdot a : a \in A^G\}$이다.
2. $G = \{e, \sigma\}$가 $A = \mathbb{Q}/\mathbb{Z}$에 $\sigma a = -a$로 작용할 때, 1을 써서 $|H^1(G, T)|$를 $n$마다 구하여라.
:::

:::solution
1. $v(a) = n \cdot a$로 정한 $v : A \to A$는 [[g-module|G-가군]]의 (2)에 의해 $G$-준동형이고 가정에 의해 전사이며 $\operatorname{Ker} v = T = \iota(T)$이다. 따라서 [[low-degree-exact-sequence|불변원과 1차 코호몰로지의 완전열]]을 $\iota : T \to A$와 $v : A \to A$에 쓸 수 있다. 그 (3)에 의해
   $$
   \operatorname{Ker} \iota_* \cong A^G/v(A^G) = A^G/nA^G
   $$
   이고, (2)에 의해 $\iota_*$의 상은 $v_* : H^1(G, A) \to H^1(G, A)$의 핵이다. [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 (3)에 의해 $v_*$는 $n$배이므로 그 핵은 $\{\xi : n \cdot \xi = 0\}$이다.

2. 유리수 $r$에 대하여 $n \cdot (\frac{r}{n} + \mathbb{Z}) = r + \mathbb{Z}$이므로 $n$배는 전사이다.

   먼저 $H^1(G, A) = \{0\}$이다. 실제로 $\sigma a - a = -2 \cdot a$이고 $2$배가 전사이므로 $(\sigma - 1)(A) = A$이다. [[first-cohomology-of-a-cyclic-group|순환군의 1차 코호몰로지]]의 (1)에 의해 $H^1(G, A)$는 $A$의 부분군인 노름 사상의 핵을 $(\sigma - 1)(A) = A$로 나눈 것이므로 원소가 하나이다. 따라서 $H^1(G, T) = \operatorname{Ker} \iota_*$이고 $|H^1(G, T)| = |A^G/nA^G|$이다.

   $r + \mathbb{Z} \in A^G$인 것은 정확히 $2r \in \mathbb{Z}$일 때이므로 $A^G = \{0 + \mathbb{Z},\ \frac{1}{2} + \mathbb{Z}\}$이다. $n$이 짝수이면 $nA^G = \{0\}$이고 $n$이 홀수이면 $nA^G = A^G$이다. 그러므로 $|H^1(G, T)|$는 $n$이 짝수이면 $2$, 홀수이면 $1$이다.
:::

:::exercise[교환되는 두 생성원에서의 값]
$G$가 군이고 $x, y \in G$가 $xy = yx$를 만족하며, $G$의 모든 원소가 정수 $i$, $j$에 대하여 $x^iy^j$ 꼴로 한 가지로 적힌다고 하자. $A$가 $G$-가군이라 하자.

1. $p, q \in A$라 하자. $f(x) = p$, $f(y) = q$인 교차 준동형 $f$가 있는 것은 정확히
   $$
   xq - q = yp - p
   $$
   일 때이고, 그때 $f$가 하나뿐임을 보여라.
2. $A = \mathbb{Z}$이고 $x$, $y$의 작용이 (가) $xa = -a$, $ya = a$일 때, (나) $xa = ya = -a$일 때, (다) 자명할 때, $H^1(G, A)$를 각각 구하여라.
:::

:::solution
1. $\{x, y\}$는 $G$의 생성 집합이므로 [[crossed-homomorphism|교차 준동형]]의 (3)에 의해 $f$는 많아야 하나이다.

   $f$가 있으면 $f(xy) = p + xq$이고 $f(yx) = q + yp$이다. $xy = yx$이므로 $p + xq = q + yp$이고, 이것은 구하는 등식이다.

   거꾸로 등식이 성립한다고 하자. 반직곱 $E = A \rtimes G$에서 $P = (p, x)$, $R = (q, y)$로 두면
   $$
   \begin{aligned}
   PR &= (p + xq,\ xy), \\
   RP &= (q + yp,\ yx)
   \end{aligned}
   $$
   이고 가정에 의해 $PR = RP$이다. $G$의 원소를 $x^iy^j$로 한 가지로 적을 수 있으므로 $S(x^iy^j) = P^iR^j$로 함수 $S : G \to E$를 정할 수 있고, $P$와 $R$가 교환되므로 [[laws-of-exponents|지수법칙]]의 (1)과 (4)에 의해 $S$는 준동형이다. $S(x^iy^j)$의 둘째 성분은 $x^iy^j$이다. 따라서 $S(g) = (f(g), g)$인 함수 $f : G \to A$가 있고, [[crossed-homomorphisms-and-complements|교차 준동형과 여부분군]]의 (1)에 의해 $f$는 교차 준동형이다. $S(x) = P$, $S(y) = R$이므로 $f(x) = p$, $f(y) = q$이다.

2. $f$를 $(f(x), f(y))$로 보내는 함수는 $Z^1(G, A)$에서 $\{(p, q) : xq - q = yp - p\}$로의 군의 동형사상이고, $B^1(G, A)$는 $\{(xa - a, ya - a) : a \in A\}$로 간다.

   (가) 조건은 $-2q = 0$, 곧 $q = 0$이다. 코경계는 $(-2a, 0)$이다. 따라서 $H^1(G, A) \cong \mathbb{Z}/2\mathbb{Z}$이다.

   (나) 조건은 $-2q = -2p$, 곧 $p = q$이다. 코경계는 $(-2a, -2a)$이다. 따라서 $H^1(G, A) \cong \mathbb{Z}/2\mathbb{Z}$이다.

   (다) 조건은 $0 = 0$이고 코경계는 $(0, 0)$뿐이다. 따라서 $H^1(G, A) \cong \mathbb{Z} \oplus \mathbb{Z}$이다.
:::
