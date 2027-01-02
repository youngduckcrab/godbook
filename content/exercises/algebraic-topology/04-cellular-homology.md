---
written_by: Claude
status: reviewed
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "18 Euler characteristic, and homology approximation, p. 48"
    note: "정수 계수 호몰로지의 계수와 꼬임 계수로 k-세포의 개수를 아래에서 어림한다. 문제 '세포의 수의 하한'은 체 계수의 차원으로 어림해 사영공간과 렌즈공간에 쓴다."
  - ref: miller-devalapurkar-algebraic-topology
    loc: "19 Coefficients, p. 50"
    note: "실사영공간의 호몰로지를 원소가 둘인 체의 계수로 계산한다. 문제 '세포의 수의 하한'의 2가 그 값을 쓴다."
added: 2027-01-02
---

:::exercise[낱말 둘의 다각형]
글자 $a$, $b$, $c$로 된 두 낱말 $w = abcba^{-1}c$와 $w' = abcabc$에서 변을 붙인 다각형 $P(w)$, $P(w')$을 생각하자.
1. $P(w)$와 $P(w')$의 꼭짓점의 개수를 각각 구하라.
2. $H_p(P(w); \mathbb{Z})$를 모든 $p$에서 구하라.
3. $H_p(P(w'); \mathbb{Z})$를 모든 $p$에서 구하고, $H_1(P(w'); \mathbb{Z})$가 $\mathbb{Z}^3/\mathbb{Z}(n_1, n_2, n_3)$과 동형이 아님을 확인하라. $n_1$, $n_2$, $n_3$은 $a$, $b$, $c$의 지수합이다.
:::

:::solution
$r$번째 변의 시작점을 $q_r$로 쓰면 $r$번째 변은 $q_r$에서 $q_{r+1}$로 가고 $q_7 = q_1$이다.

**1.** *$w = abcba^{-1}c$.* $a$는 1, 5번째 변이고 방향이 반대이므로 $q_1 \sim q_6$, $q_2 \sim q_5$이다. $b$는 2, 4번째 변이고 방향이 같으므로 $q_2 \sim q_4$, $q_3 \sim q_5$이다. $c$는 3, 6번째 변이고 방향이 같으므로 $q_3 \sim q_6$, $q_4 \sim q_1$이다. 이것을 이으면 $q_1 \sim q_6 \sim q_3 \sim q_5 \sim q_2 \sim q_4$이므로 꼭짓점은 하나이다.

*$w' = abcabc$.* 같은 글자의 두 변은 세 칸 떨어져 있고 방향이 같으므로 $q_1 \sim q_4$, $q_2 \sim q_5$, $q_3 \sim q_6$이고, 꼭짓점의 짝은 이것뿐이다. 따라서 꼭짓점은 셋이다.

**2.** 지수합은 $a$가 $0$, $b$가 $2$, $c$가 $2$이다. 꼭짓점이 하나이므로 [[polygon-quotients-and-their-homology|변을 붙인 다각형과 정해 준 호몰로지]]의 (3)에 의해 $H_0 \cong \mathbb{Z}$이고
$$
\begin{aligned}
H_1(P(w); \mathbb{Z}) &\cong \mathbb{Z}^3/\mathbb{Z}(0, 2, 2), \\
H_2(P(w); \mathbb{Z}) &\cong \{r \in \mathbb{Z} : 2r = 0\} \\
&= \{0\}
\end{aligned}
$$
이다. $(1, 0, 0)$, $(0, 1, 1)$, $(0, 0, 1)$은 $\mathbb{Z}^3$의 기저이고 $(0, 2, 2) = 2(0, 1, 1)$이므로 $H_1(P(w); \mathbb{Z}) \cong \mathbb{Z}^2 \oplus \mathbb{Z}_2$이다. 다른 $p$에서는 영가군이다.

**3.** 꼭짓점 $q_1$, $q_2$, $q_3$의 류를 $x_1$, $x_2$, $x_3$이라 하자. 지수합은 모두 $2$이다. 그 항목의 (2)에 의해
$$
\begin{aligned}
d_1[\mathsf{a}] &= [x_2] - [x_1], \\
d_1[\mathsf{b}] &= [x_3] - [x_2], \\
d_1[\mathsf{c}] &= [x_1] - [x_3], \\
d_2[\mathsf{e}] &= 2([\mathsf{a}] + [\mathsf{b}] + [\mathsf{c}])
\end{aligned}
$$
이다. $d_1$의 상은 계수의 합이 $0$인 원소 전체이므로 $H_0 \cong \mathbb{Z}$이다. $d_1(r[\mathsf{a}] + s[\mathsf{b}] + t[\mathsf{c}]) = 0$은 $r = s = t$와 같으므로 $\operatorname{Ker} d_1$은 $[\mathsf{a}] + [\mathsf{b}] + [\mathsf{c}]$를 기저로 갖고, 그 가운데 $d_2$의 상은 기저의 $2$배가 생성한다. 따라서 [[cellular-homology|세포 호몰로지]]의 (2)에 의해 $H_1(P(w'); \mathbb{Z}) \cong \mathbb{Z}_2$이다. $d_2$는 단사이므로 $H_2(P(w'); \mathbb{Z})$는 영가군이고, 다른 $p$에서도 영가군이다.

한편 2와 같은 계산으로 $\mathbb{Z}^3/\mathbb{Z}(2, 2, 2) \cong \mathbb{Z}^2 \oplus \mathbb{Z}_2$이고 이것은 무한집합이다. $\mathbb{Z}_2$는 유한집합이므로 둘은 동형이 아니다. 다각형 항목의 (3)에서 꼭짓점이 하나라는 가정은 뺄 수 없다.
:::

:::exercise[원에 원판 둘을 붙인 공간]
$a$, $b$는 정수이고 둘 다 $0$은 아니다. $\gamma(s) = (\cos 2\pi s, \sin 2\pi s)$로 쓴다. 원 $\mathbb{S}^1$에 $0$-세포 $\gamma(0)$ 하나와, 특성 사상이 $\Phi(x) = \gamma\bigl(\tfrac{1}{2}(x + 1)\bigr)$인 $1$-세포 $\mathsf{c}$ 하나로 된 세포 구조를 준다. $\gamma(s)$를 $\gamma(as)$로 보내는 함수와 $\gamma(bs)$로 보내는 함수를 붙임 사상으로 하여 $2$-세포 $\mathsf{e}$와 $\mathsf{e}'$을 차례로 붙인 유한 CW 복합체를 $X_{a,b}$라 하자.
1. $d_2[\mathsf{e}] = a[\mathsf{c}]$, $d_2[\mathsf{e}'] = b[\mathsf{c}]$임을 보여라.
2. 모든 $p$에서 $H_p(X_{a,b}; \mathbb{Z})$를 구하라.
3. 모든 $p$와 단위원을 갖는 모든 가환환 $R$에서 $H_p(X_{2,3}; R) \cong H_p(\mathbb{S}^2; R)$임을 보여라.
:::

:::solution
**1.** $\mathsf{e}$의 특성 사상을 $\mathbb{S}^1$로 제한한 것은 붙임 사상이므로 [[cellular-boundary-formula|세포 경계 공식]]의 (5)에서 $s_* = 0$으로 두면 $c(s) = \gamma(as)$이다. $a = 0$이면 $c$는 $0$-세포에 머무르므로 (가)에 의해 $d_2[\mathsf{e}] = 0$이다. $a \ne 0$이면 $[0, 1]$을 $|a|$등분하자. $1 \le r \le |a|$이고 $s \in [\frac{r-1}{|a|}, \frac{r}{|a|}]$일 때 $u = |a|s - (r - 1) \in [0, 1]$로 쓰면
$$
\begin{aligned}
c(s) &= \gamma(u) = \Phi(2u - 1) \\
&\qquad (a > 0), \\
c(s) &= \gamma(-u) = \Phi(1 - 2u) \\
&\qquad (a < 0)
\end{aligned}
$$
이다. $a < 0$일 때의 식은 $\gamma(-u) = \gamma(1 - u)$에서 나온다. $a > 0$이면 모든 구간이 (나)에, $a < 0$이면 모든 구간이 (다)에 들므로 $d_2[\mathsf{e}] = a[\mathsf{c}]$이다. $\mathsf{e}'$에서는 $a$를 $b$로 바꾼다.

**2.** 세포는 차원 $0, 1, 2$에 각각 $1, 1, 2$개이다. 그 항목의 (3)에 의해 $d_1[\mathsf{c}] = [\Phi(1)] - [\Phi(-1)] = 0$이다. 따라서 [[cellular-homology|세포 호몰로지]]의 (2)에 의해 $H_0 \cong \mathbb{Z}$이고
$$
\begin{aligned}
&H_1(X_{a,b}; \mathbb{Z}) \cong \mathbb{Z}/(a\mathbb{Z} + b\mathbb{Z}), \\
&H_2(X_{a,b}; \mathbb{Z}) \\
&\cong \{(x, y) \in \mathbb{Z}^2 : ax + by = 0\}
\end{aligned}
$$
이며, 다른 $p$에서는 영가군이다.

$g = \gcd(a, b)$라 하고 $a = ga'$, $b = gb'$으로 쓰자. [[bezout-identity|베주 항등식]]에 의해 $ua + vb = g$인 정수 $u$, $v$가 있으므로 $a\mathbb{Z} + b\mathbb{Z} = g\mathbb{Z}$이고 $H_1(X_{a,b}; \mathbb{Z}) \cong \mathbb{Z}_g$이다. 또 $ua' + vb' = 1$이다. $ax + by = 0$이면 $a'x + b'y = 0$이고, $r = vx - uy$로 두면
$$
\begin{aligned}
b'r &= vb'x - ub'y \\
&= vb'x + ua'x = x, \\
-a'r &= -va'x + ua'y \\
&= vb'y + ua'y = y
\end{aligned}
$$
이므로 $(x, y) = r(b', -a')$이다. 거꾸로 $(b', -a')$은 식을 만족한다. $(b', -a') \ne (0, 0)$이므로 이것은 기저이고 $H_2(X_{a,b}; \mathbb{Z}) \cong \mathbb{Z}$이다.

**3.** 세포 호몰로지의 (5)에 의해 $R$ 계수에서도 $d_1 = 0$, $d_2[\mathsf{e}] = 2[\mathsf{c}]$, $d_2[\mathsf{e}'] = 3[\mathsf{c}]$이다. $d_2([\mathsf{e}'] - [\mathsf{e}]) = [\mathsf{c}]$이므로 $d_2$는 전사이고 $H_1(X_{2,3}; R)$는 영가군이다. $x, y \in R$이고 $2x + 3y = 0$이라 하고 $r = x + y$로 두자. $3r = 3x + 3y = 3x - 2x = x$이고 $-2r = -2x - 2y = 3y - 2y = y$이므로 $(x, y) = r(3, -2)$이다. 거꾸로 $r(3, -2)$는 식을 만족하고, $r(3, -2) = 0$이면 $r = 3r - 2r = 0$이다. 그러므로 $H_2(X_{2,3}; R) \cong R$이다. $H_0(X_{2,3}; R) \cong R$이고 다른 $p$에서는 영가군이므로, [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (1)에서 읽은 $\mathbb{S}^2$의 호몰로지와 모든 차수에서 같다.
:::

:::exercise[세포의 수의 하한]
1. $X$가 유한 CW 복합체이고 $c_k$가 $k$-세포의 개수이며 $F$가 체이면 $\dim_F H_k(X; F) \le c_k$임을 보여라.
2. $n \ge 1$일 때 $\mathbb{R}\mathrm{P}^n$의 어떤 세포 구조에도 $0 \le k \le n$인 모든 차원 $k$의 세포가 있음을 보여라.
3. $n \ge 1$, $m \ge 1$이고 $L = L(m; q_1, \dots, q_n)$이 렌즈공간이라 하자. $L$의 세포 구조에 드는 세포의 개수의 최솟값은 $m \ge 2$이면 $2n$이고 $m = 1$이면 $2$임을 보여라.
:::

:::solution
**1.** 체는 [[euclidean-domain|유클리드 정역]]의 (4)에 의해 유클리드 정역이므로 [[cellular-homology|세포 호몰로지]]의 (4)의 (ii)에 의해 $H_k(X; F)$는 원소 $c_k$개로 생성된다. 생성하는 열의 길이는 차원 이상이므로([[dimension-over-a-field|체 위의 차원]]의 (5)의 (iv)) $\dim_F H_k(X; F) \le c_k$이다.

**2.** [[homology-of-projective-spaces|실사영공간과 복소사영공간의 호몰로지]]의 (3)에 의해 $0 \le k \le n$이면 $H_k(\mathbb{R}\mathrm{P}^n; \mathbb{Z}_2) \cong \mathbb{Z}_2$이다. $\mathbb{Z}_2$는 체이므로 1에 의해 $c_k \ge 1$이다. 1은 어떤 세포 구조에도 쓸 수 있다.

**3.** $m \ge 2$라 하고 $m$의 소인수 $q$를 하나 잡자. $\mathbb{Z}_q$는 체이고 그 안에서 $m = 0$이다. 그러므로 [[homology-of-lens-spaces|렌즈공간의 호몰로지]]의 (4)에서 $R = \mathbb{Z}_q$로 두면 $R/mR = R$, $\{r \in R : mr = 0\} = R$이고, $0 \le p \le 2n - 1$인 모든 $p$에서 $H_p(L; \mathbb{Z}_q) \cong \mathbb{Z}_q$이다. 1에 의해 이 $2n$개의 차원마다 세포가 하나 이상 있으므로 세포는 $2n$개 이상이다. 그 항목의 (2)의 세포 구조는 $0 \le p \le 2n - 1$인 차원마다 세포가 하나이므로 $2n$개로 충분하다.

$m = 1$이면 작용하는 군이 자명하므로 $L$은 $\mathbb{S}^{2n-1}$과 위상동형이다. [[finite-cw-complex|유한 CW 복합체]]의 (7)의 (i)에 의해 세포 둘로 된 세포 구조가 있다. 렌즈공간 항목의 (4)에 의해 $H_0(L; F)$와 $H_{2n-1}(L; F)$가 모두 $1$차원이고 $2n - 1 \ge 1$이므로 1에 의해 세포는 둘 이상이다.
:::

:::exercise[사영공간에서 뼈대로 가는 수축사상]
$1 \le k < n$이고 $X_k$는 [[homology-of-projective-spaces|실사영공간과 복소사영공간의 호몰로지]]의 (2)의 세포 구조에서 $\mathbb{R}\mathrm{P}^n$의 $k$-뼈대라 하자. $X_k$는 $\mathbb{R}\mathrm{P}^k$와 위상동형이다.
1. $H_{k+1}(\mathbb{R}\mathrm{P}^n, X_k; \mathbb{Z})$를 구하라. 답은 $k$의 홀짝과 $n = k + 1$인지에 따라 다르다.
2. $k$가 홀수이면 $\mathbb{R}\mathrm{P}^n$에서 $X_k$로 가는 수축사상이 없음을 보여라.
3. $k$가 짝수이면 단위원을 갖는 모든 가환환 $R$와 모든 $p$에서 포함함수가 유도하는 $i_* : H_p(X_k; R) \to H_p(\mathbb{R}\mathrm{P}^n; R)$가 단사임을 보여라. 그러므로 2의 논증은 $k$가 짝수일 때 쓸 수 없다.
:::

:::solution
실사영공간과 복소사영공간의 호몰로지의 (2)에 의해 세포는 $0 \le j \le n$인 차원마다 하나 $\mathsf{e}_j$이고, $d_j[\mathsf{e}_j]$는 $j$가 짝수이면 $\pm 2[\mathsf{e}_{j-1}]$, 홀수이면 $0$이다.

**1.** [[cellular-boundary-formula|세포 경계 공식]]의 (6)에 의해 $(\mathbb{R}\mathrm{P}^n, X_k)$의 세포 사슬 복합체는 차원이 $k$ 이하인 세포의 류를 $0$으로 둔 것이다. 그러므로 차수 $k + 1$의 사슬은 모두 순환이고, 그 차수의 경계는 $n \ge k + 2$이면 $d_{k+2}[\mathsf{e}_{k+2}]$가 생성하며 $n = k + 1$이면 $0$뿐이다. [[cellular-homology|세포 호몰로지]]의 (2)에 의해 답은 다음과 같다.
- $n = k + 1$이면 $\mathbb{Z}$이다.
- $n \ge k + 2$이고 $k$가 홀수이면 $k + 2$가 홀수여서 $d_{k+2} = 0$이므로 $\mathbb{Z}$이다.
- $n \ge k + 2$이고 $k$가 짝수이면 $d_{k+2}[\mathsf{e}_{k+2}] = \pm 2[\mathsf{e}_{k+1}]$이므로 $\mathbb{Z}_2$이다.

**2.** 수축사상이 있으면 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (4)에 의해 $i_* : H_k(X_k; \mathbb{Z}) \to H_k(\mathbb{R}\mathrm{P}^n; \mathbb{Z})$는 단사이다. $k$가 홀수이므로 사영공간 항목의 (3)에 의해 $H_k(X_k; \mathbb{Z}) \cong \mathbb{Z}$이고, $0 < k < n$이므로 $H_k(\mathbb{R}\mathrm{P}^n; \mathbb{Z}) \cong \mathbb{Z}_2$이다. 무한집합에서 유한집합으로 가는 단사는 없으므로 모순이다.

**3.** $p > k$이면 $H_p(X_k; R)$가 영가군이고, $p < k$이면 [[homology-of-skeleta|뼈대의 상대 호몰로지]]의 (3)의 (ii)에서 부분 복합체를 공집합으로 둔 것에 의해 $i_*$는 동형사상이다.

$p = k$라 하자. 포함함수는 뼈대를 뼈대로 보내므로 세포 호몰로지의 (3)에 의해, $i_*$는 세포 사슬 복합체의 포함이 유도하는 준동형에 대응한다. $X_k$에서 차수 $k$의 호몰로지는 $\operatorname{Ker} d_k$이고, $\mathbb{R}\mathrm{P}^n$에서는 $\operatorname{Ker} d_k$를 $d_{k+1}$의 상으로 나눈 몫가군이다. $k + 1$은 홀수이므로 $d_{k+1} = 0$이고, $i_*$는 동형사상이다.
:::

:::exercise[짝수 차원 구면의 곱이 덮는 공간]
$a$, $b$는 자연수이고 $Y = \mathbb{S}^{2a} \times \mathbb{S}^{2b}$라 하자.
1. $X$가 유한 CW 복합체이고 $d \ge 1$이며, 모든 섬유의 원소가 $d$개인 피복 사상 $Y \to X$가 있으면 $d \in \{1, 2, 4\}$임을 보여라.
2. $d = 1, 2, 4$마다 그런 유한 CW 복합체 $X$와 피복 사상이 있음을 보여라.
3. $\mathbb{T} \times \mathbb{S}^{2b}$에서는 모든 $d \ge 1$에 대하여, 모든 섬유의 원소가 $d$개인 피복 사상 $\mathbb{T} \times \mathbb{S}^{2b} \to \mathbb{T} \times \mathbb{S}^{2b}$가 있음을 보여라.
:::

:::solution
**1.** [[finite-cw-complex|유한 CW 복합체]]의 (7)의 (i)에 의해 $\mathbb{S}^{2a}$는 $0$-세포 하나와 $2a$-세포 하나로 된 유한 CW 복합체이므로 $\chi(\mathbb{S}^{2a}) = 2$이고, $\chi(\mathbb{S}^{2b}) = 2$이다. [[euler-characteristic-of-a-finite-cw-complex|유한 CW 복합체의 오일러 지표]]의 (3)에 의해 $\chi(Y) = 4$이고, (4)에 의해 $4 = d\,\chi(X)$이다. $\chi(X)$는 정수이므로 $d$는 $4$의 양의 약수이다.

**2.** $d = 1$이면 $Y$의 항등함수를 쓴다. 표준 몫사상 $\pi_a : \mathbb{S}^{2a} \to \mathbb{R}\mathrm{P}^{2a}$는 [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (3)의 것이고, [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 (1)에 의해 열린 사상인 연속 전사이다.

$d = 4$일 때, 군 $G = \{1, -1\} \times \{1, -1\}$이 $Y$에 $(\varepsilon, \varepsilon') \cdot (x, y) = (\varepsilon x, \varepsilon' y)$로 작용하게 하자. $G$의 원소는 위상동형사상으로 작용하고, 항등원이 아닌 원소는 적어도 한 좌표의 부호를 바꾸므로 고정점이 없다. $Y$는 하우스도르프 공간이고 $G$는 유한군이므로 군의 작용으로 얻는 피복의 (5)에 의해 이 작용은 판을 가른다. $f(x, y) = (\pi_a(x), \pi_b(y))$로 정한 $f : Y \to \mathbb{R}\mathrm{P}^{2a} \times \mathbb{R}\mathrm{P}^{2b}$는 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)의 (iv)에 의해 열린 사상인 연속 전사이고, $f(x, y) = f(x', y')$인 것은 정확히 $(x', y')$이 $(x, y)$의 궤도에 들 때이다. 따라서 군의 작용 항목의 (6)에 의해 $f$는 피복 사상이고, 섬유는 궤도이므로 원소가 $4$개이다. 공역은 유한 CW 복합체의 (6)에 의해 유한 CW 복합체이다.

$d = 2$일 때는 군 $\{1, -1\}$을 $\varepsilon \cdot (x, y) = (x, \varepsilon y)$로 작용하게 하고 $f(x, y) = (x, \pi_b(y))$로 둔다. 항등함수도 열린 사상인 연속 전사이므로 위의 논증이 그대로 통하고, $f : Y \to \mathbb{S}^{2a} \times \mathbb{R}\mathrm{P}^{2b}$는 섬유의 원소가 $2$개인 피복 사상이다.

**3.** $\mu_d = \{\zeta \in \mathbb{T} : \zeta^d = 1\}$은 원소가 $d$개인 군이고 $E = \mathbb{T} \times \mathbb{S}^{2b}$에 $\zeta \cdot (z, y) = (\zeta z, y)$로 작용한다. 항등원이 아닌 원소는 고정점이 없으므로 군의 작용 항목의 (5)와 (2)에 의해 표준 몫사상 $q : E \to \mu_d \backslash E$는 섬유의 원소가 $d$개인 피복 사상이다.

$f(z, y) = (z^d, y)$로 정한 $f : E \to E$는 연속인 전사이고, $f(z, y) = f(z', y')$인 것은 정확히 두 점이 같은 궤도에 들 때이다. 따라서 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (3)에 의해 $f = \bar{f} \circ q$인 연속인 전단사 $\bar{f} : \mu_d \backslash E \to E$가 있다. $E$는 콤팩트하므로 $\mu_d \backslash E$도 콤팩트하고 $E$는 하우스도르프 공간이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)에 의해 $\bar{f}$는 위상동형사상이다. 그러므로 $f$는 섬유의 원소가 $d$개인 피복 사상이다. 이때 $\chi(E) = 0$이어서 1의 식 $\chi(E) = d\,\chi(E)$는 $d$에 아무 조건도 주지 않는다.
:::

:::exercise[모든 소수 법 계수에서 사라지는 호몰로지]
$X$는 공집합이 아닌 유한 CW 복합체이다.
1. $q$가 소수이고 $p \ge 1$이며 $H_p(X; \mathbb{Z}_q)$가 영가군이면, $H_p(X; \mathbb{Z})$의 모든 원소는 어떤 원소의 $q$배임을 보여라.
2. 모든 소수 $q$와 모든 $p$에서 $\tilde{H}_p(X; \mathbb{Z}_q)$가 영가군이면, 모든 $p$에서 $\tilde{H}_p(X; \mathbb{Z})$도 영가군임을 보여라.
3. $q_1, \dots, q_s$가 소수이면, 모든 $i$와 $p$에서 $\tilde{H}_p(X; \mathbb{Z}_{q_i})$가 영가군이지만 $\tilde{H}_1(X; \mathbb{Z})$는 영가군이 아닌 유한 CW 복합체 $X$가 있음을 보여라.
:::

:::solution
**1.** [[homology-of-skeleta|뼈대의 상대 호몰로지]]의 (1)의 (ii)의 준동형 $u : C(X; \mathbb{Z}) \to C(X; \mathbb{Z}_q)$는 단체마다 계수를 법 $q$의 류로 바꾼다. $u$는 전사이고, 핵은 모든 계수가 $q$의 배수인 사슬 전체이다. $C_p(X; \mathbb{Z})$에서 $q$배는 단사이므로
$$
\begin{aligned}
0 &\to C(X; \mathbb{Z}) \xrightarrow{\ q\ } C(X; \mathbb{Z}) \\
&\xrightarrow{\ u\ } C(X; \mathbb{Z}_q) \to 0
\end{aligned}
$$
은 $\mathbb{Z}$-가군의 사슬 복합체의 짧은 완전열이다. [[long-exact-homology-sequence|긴 완전열과 연결 준동형]]의 (2)에 의해
$$
\begin{aligned}
H_p(X; \mathbb{Z}) &\xrightarrow{\ q\ } H_p(X; \mathbb{Z}) \\
&\to H_p(X; \mathbb{Z}_q)
\end{aligned}
$$
는 가운데에서 완전하다. 오른쪽이 영가군이므로 $q$배는 전사이다.

**2.** *$p = 0$.* 소수 $q$를 하나 잡으면 $\tilde{H}_0(X; \mathbb{Z}_q)$가 영가군이므로 [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (3)에 의해 $X$는 경로연결이고, 같은 (3)에 의해 $\tilde{H}_0(X; \mathbb{Z})$는 영가군이다.

*$p \ge 1$.* $G = H_p(X; \mathbb{Z})$는 [[cellular-homology|세포 호몰로지]]의 (4)의 (ii)에 의해 유한생성 아벨군이다. [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)에 의해 $G$는 $\mathbb{Z}_{d_1}, \dots, \mathbb{Z}_{d_s}$($d_i \ge 2$)와 $\mathbb{Z}$ $r$개의 직곱과 동형이다. 1에 의해 모든 소수 $q$에서 $G$의 $q$배는 전사이고, 직곱의 성분마다 그렇다. $s \ge 1$이면 $d_1$의 소인수 $q$를 잡자. $[1] = q[x]$인 $[x] \in \mathbb{Z}_{d_1}$이 있으면 $q \mid d_1 \mid qx - 1$이 되어 모순이다. $r \ge 1$이면 $1 = 2x$인 정수 $x$가 없으므로 $2$배가 전사가 아니다. 따라서 $s = r = 0$이고 $G$는 영가군이다. $p < 0$이면 처음부터 영가군이다.

**3.** [[infinitely-many-primes|소수는 무한히 많다]]에 의해 $q_1, \dots, q_s$와 다른 소수 $m$이 있다. $X = P(a^m)$을 한 글자 $a$를 $m$번 이은 낱말의 다각형이라 하자. [[polygon-quotients-and-their-homology|변을 붙인 다각형과 정해 준 호몰로지]]의 (4)의 (iii)에 의해 $\tilde{H}_1(X; \mathbb{Z}) \cong \mathbb{Z}_m$은 영가군이 아니다.

$R = \mathbb{Z}_{q_i}$라 하자. $m$과 $q_i$는 서로 다른 소수이므로 서로소이고, [[inverse-modulo-n|법 n에 대한 역원]]의 (1)에 의해 $m$은 $R$에서 역원을 갖는다. 그러므로 $R/mR$와 $\{r \in R : mr = 0\}$은 영가군이고 $H_1(X; R)$와 $H_2(X; R)$도 영가군이다. 꼭짓점이 하나이므로 그 항목의 (3)에 의해 $H_0(X; R) \cong R$이고 나머지 차수에서는 영가군이다. $X$는 $\mathbb{B}^2$의 연속 상이어서 경로연결이므로 $\tilde{H}_0(X; R)$도 영가군이다.
:::
