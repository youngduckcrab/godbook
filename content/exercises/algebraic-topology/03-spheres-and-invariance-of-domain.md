---
written_by: Claude
status: reviewed
sources:
  - ref: chen-napkin
    loc: "Excision and relative homology 장, A few harder problems to think about 절, tex/homology/excision.tex:533–538"
    note: "반평면의 점에서 국소 호몰로지를 구하는 문제이다. 문제 '한 모서리에 붙은 반평면 m장'은 반평면 m장을 모서리에서 붙인 공간으로 넓힌 것이고, m = 1 이면 그 문제의 모서리 점이다."
added: 2027-01-02
---

:::exercise[사상도를 법 m 계수로 보기]
$n \ge 1$, $m \ge 2$는 정수이고, $\mathbb{S}^n$의 연속인 자기 사상 $f$의 사상도를 $k$라 하자.
1. $f_* : H_n(\mathbb{S}^n; \mathbb{Z}_m) \to H_n(\mathbb{S}^n; \mathbb{Z}_m)$의 핵의 원소의 개수는 $\gcd(k, m)$임을 보여라. 따라서 $f_*$가 동형사상인 것은 정확히 $k$와 $m$이 서로소일 때이다.
2. 사상도가 $0$인 사상과 사상도가 $60$인 사상이 $H_n(\mathbb{S}^n; \mathbb{Z}_m)$에 서로 다른 준동형을 유도하는 가장 작은 $m \ge 2$를 구하라.
3. 사상도가 서로 다른 두 사상 $f$, $g$에 대하여, $f_* \ne g_* : H_n(\mathbb{S}^n; \mathbb{Z}_m) \to H_n(\mathbb{S}^n; \mathbb{Z}_m)$인 $m \ge 2$가 있음을 보여라.
:::

:::solution
[[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 (1)에 의해 $r$을 $r\zeta_n$으로 보내는 함수는 동형사상 $\mathbb{Z}_m \to H_n(\mathbb{S}^n; \mathbb{Z}_m)$이고, (2)에 의해 $f_*$는 이 동형으로 $\mathbb{Z}_m$의 $k$배, 곧 $[x]$를 $[kx]$로 보내는 함수에 대응한다.

**1.** 핵은 $kx \equiv 0 \pmod m$인 $[x]$ 전체이다. $\gcd(k, m)$은 $0$을 나누므로 [[linear-congruence-solution-count|일차 합동식의 해의 개수]]의 (4)에 의해 이런 류는 정확히 $\gcd(k, m)$개이다. $H_n(\mathbb{S}^n; \mathbb{Z}_m)$은 원소가 $m$개인 유한집합이므로 $f_*$가 동형사상인 것은 단사인 것과 같고, 이것은 $\gcd(k, m) = 1$과 같다.

**2.** 사상도가 $k$, $l$인 두 사상이 같은 준동형을 유도하는 것은 $[1]$에서의 값이 같은 것, 곧 $m \mid k - l$과 같다. $60$은 $2, 3, 4, 5, 6$으로 나누어떨어지고 $7$로는 나누어떨어지지 않으므로 답은 $m = 7$이다.

**3.** 사상도를 $k \ne l$이라 하고 $m = |k - l| + 1$로 두자. $m \ge 2$이고 $0 < |k - l| < m$이므로 $m \nmid k - l$이며, 2의 첫 문장에 의해 $f_* \ne g_*$이다.
:::

:::exercise[낮은 차원의 집합으로 구면 덮기]
$n \ge 2$는 정수이다.
1. $X \subseteq \mathbb{S}^n$이 $\mathbb{R}^{n-1}$의 어떤 부분집합과 위상동형이면 $\mathbb{S}^n$에서 $X$의 내부는 공집합임을 보여라.
2. $r \ge 1$이고 $D_1, \dots, D_r \subseteq \mathbb{S}^n$이 저마다 $0 \le k_i < n$인 어떤 공 $\mathbb{B}^{k_i}$와 위상동형이면 $D_1 \cup \dots \cup D_r \ne \mathbb{S}^n$임을 보여라.
3. $\mathbb{S}^{n-1}$과 위상동형인 집합 유한 개의 합집합도 $\mathbb{S}^n$ 전체가 아님을 보여라.
:::

:::solution
**1.** $h : X \to Y$가 $Y \subseteq \mathbb{R}^{n-1}$로의 위상동형사상이라 하고, $\mathbb{S}^n$에서 $X$의 내부 $U$가 공집합이 아니라고 하자. $a \in U$를 하나 잡자. [[complements-of-balls-and-spheres|구면에서 공과 구면을 뺀 여집합]]의 (1)의 (i)의 입체사영 $\sigma_a : \mathbb{S}^n - \{a\} \to a^\perp$에 $a^\perp$의 정규직교 기저로 잡은 좌표를 이으면 위상동형사상 $\sigma : \mathbb{S}^n - \{a\} \to \mathbb{R}^n$을 얻는다.

$V = \sigma(U - \{a\})$는 $\mathbb{R}^n$의 열린집합이다. $\mathbb{S}^n$에서 한 점 집합 $\{a\}$는 열린집합이 아니므로 $U \ne \{a\}$이고 $V \ne \emptyset$이다. $h \circ \sigma^{-1}$을 $V$로 제한한 것은 $V$에서 $\mathbb{R}^{n-1}$로 가는 연속인 단사이다. $n > n - 1 \ge 1$이므로 이것은 [[invariance-of-domain|영역의 불변성]]의 (2)에 어긋난다.

**2.** $k_i \le n - 1$이므로 $\mathbb{B}^{k_i}$는 $\mathbb{R}^{n-1}$의 부분집합과 위상동형이고, 1에 의해 $D_i$의 내부는 공집합이다. $D_i$는 콤팩트하므로 $\mathbb{S}^n$의 닫힌집합이다. 이제 $r$에 대한 귀납으로, 내부가 공집합인 닫힌집합 $r$개의 합집합은 공집합이 아닌 열린집합 $U$를 품지 않음을 보인다. $r = 1$이면 내부가 공집합이라는 말이다. $r \ge 2$이고 $U \subseteq D_1 \cup \dots \cup D_r$라 하자. $U \not\subseteq D_r$이므로 $U - D_r$는 공집합이 아닌 열린집합이고 $D_1 \cup \dots \cup D_{r-1}$에 든다. 이것은 귀납 가정에 어긋난다. $U = \mathbb{S}^n$으로 두면 결론을 얻는다.

**3.** $\mathbb{S}^{n-1}$은 마지막 좌표가 $0$ 이상인 부분과 $0$ 이하인 부분의 합집합이고, 두 부분은 구면에서 공과 구면을 뺀 여집합의 (1)의 (ii)에 의해 각각 $\mathbb{B}^{n-1}$과 위상동형이다($n - 1 \ge 1$이고 $s = 0$으로 쓴다). 그러므로 $\mathbb{S}^{n-1}$과 위상동형인 집합 $r$개의 합집합은 $\mathbb{B}^{n-1}$과 위상동형인 집합 $2r$개의 합집합이고, 2에 의해 $\mathbb{S}^n$이 아니다.
:::

:::exercise[켤레가 섞인 함수를 구면으로 넓히기]
$G : \mathbb{C} \to \mathbb{C}$를 $G(z) = z^3 + \overline{z}^2$으로 정하고, $S : \mathbb{C} \to \mathbb{S}^2 - \{e_3\}$을 입체사영의 역함수라 하자. $\hat{G}(e_3) = e_3$, $\hat{G}(S(z)) = S(G(z))$로 정한 $\hat{G} : \mathbb{S}^2 \to \mathbb{S}^2$를 본다.
1. $\hat{G}$가 연속이고, $\hat{G}(x) = S(0)$인 점이 정확히 여섯임을 보여라.
2. 여섯 점에서 $\hat{G}$의 국소 차수를 각각 구하라.
3. $\hat{G}$의 사상도를 구하고, $G$가 전사임을 보여라.
:::

:::solution
**1.** $\hat{G}$는 $\mathbb{S}^2 - \{e_3\}$에서 $S \circ G \circ S^{-1}$이므로 거기서 연속이다. [[stereographic-projection|입체사영]]의 (2)에 의해 $S(z)$의 셋째 좌표는 $1 - 2/(|z|^2 + 1)$이므로, $S(z)$가 $e_3$에 가까워지는 것은 $|z|$가 한없이 커지는 것과 같다. $|G(z)| \ge |z|^3 - |z|^2$은 $|z|$와 함께 한없이 커지므로 $\hat{G}$는 $e_3$에서도 연속이다.

$G(z) = 0$이면 $|z|^3 = |z|^2$이므로 $z = 0$이거나 $|z| = 1$이다. $|z| = 1$이면 $\overline{z} = z^{-1}$이므로 $G(z) = 0$은 $z^5 = -1$과 같고, 이 식의 해는 다섯이며 모두 $|z| = 1$을 만족한다. 따라서 $G$의 영점은 $0$과 이 다섯 점이다. $\hat{G}(e_3) = e_3 \ne S(0)$이므로 구하는 점은 $S$로 옮긴 여섯 점이다.

**2.** $\mathbb{C}$를 $\mathbb{R}^2$으로 본다. $G(a) = 0$이면 $S(a)$ 둘레에서 $\hat{G} = S \circ G \circ S^{-1}$이다. $\mathbb{C}$는 연결이므로 [[local-degree|국소 차수]]의 (5)에 의해 $\deg(S, \cdot)$는 한 값 $\pm 1$이고 $\deg(S^{-1}, S(a)) = \deg(S, a)$이다. 그 항목의 (3)에 의해
$$
\begin{aligned}
&\deg(\hat{G}, S(a)) \\
&= \deg(S, 0)\,\deg(G, a)\,\deg(S, a) \\
&= \deg(G, a)
\end{aligned}
$$
이다.

*$a^5 = -1$일 때.* $G$의 $a$에서의 전미분은 $h$를 $\alpha h + \beta \overline{h}$로 보낸다. 여기서 $\alpha = 3a^2$, $\beta = 2\overline{a}$이다. $\alpha = \alpha_1 + \alpha_2 i$, $\beta = \beta_1 + \beta_2 i$로 쓰면 그 행렬식은
$$
\begin{aligned}
&\det \begin{pmatrix} \alpha_1 + \beta_1 & -\alpha_2 + \beta_2 \\ \alpha_2 + \beta_2 & \alpha_1 - \beta_1 \end{pmatrix} \\
&= |\alpha|^2 - |\beta|^2 = 9 - 4 = 5
\end{aligned}
$$
이므로 양수이다. [[local-degree-computations|국소 차수의 계산과 모든 정수의 사상도]]의 (2)에 의해 $\deg(G, a) = 1$이다.

*$a = 0$일 때.* $V = \{z : |z| < 1\}$에서 $F(z, t) = \overline{z}^2 + (1 - t)z^3$으로 두자. $z \in V - \{0\}$이면 $|(1 - t)z^3| \le |z|^3 < |z|^2$이므로 $F(z, t) \ne 0$이고, $F(0, t) = 0$이다. 국소 차수의 (4)에 의해 $\deg(G, 0) = \deg(g, 0)$이다. 여기서 $g(z) = \overline{z}^2$이다.

$g$는 $c(z) = \overline{z}$와 $q(z) = z^2$의 합성 $q \circ c$이다. $c$는 행렬식이 $-1$인 선형사상이므로 국소 차수의 계산의 (1)에 의해 $\deg(c, 0) = -1$이다. 그 항목의 (6)에 의해 $\hat{q}$의 사상도는 $2$이고 $\hat{q}(x) = S(0)$인 점은 $S(0)$뿐이므로, 국소 차수의 (2)에 의해 $\deg(\hat{q}, S(0)) = 2$이다. 위와 같은 계산으로 $\deg(q, 0) = 2$이다. 따라서 국소 차수의 (3)에 의해 $\deg(G, 0) = 2 \cdot (-1) = -2$이다.

**3.** 국소 차수의 (2)에 의해 $\hat{G}$의 사상도는 $-2 + 5 \cdot 1 = 3$이다. 사상도가 $0$이 아니므로 같은 (2)의 마지막 문장에 의해 $\hat{G}$는 전사이다. $w \in \mathbb{C}$이면 $\hat{G}(x) = S(w)$인 $x$가 있고, $\hat{G}(e_3) = e_3 \ne S(w)$이므로 $x = S(z)$인 $z \in \mathbb{C}$가 있어 $G(z) = w$이다.
:::

:::exercise[한 모서리에 붙은 반평면 m장]
$m \ge 1$은 정수이다. $\mathbb{R}^3$의 점을 $z \in \mathbb{C}$와 $t \in \mathbb{R}$의 쌍 $(z, t)$로 쓰고
$$
\begin{aligned}
C_m = \{(z, t) :\ &z = 0 \text{이거나} \\
&(z/|z|)^m = 1\}
\end{aligned}
$$
이라 하자. 계수는 $\mathbb{Z}$이다.
1. $z_0 \ne 0$인 $x = (z_0, t_0) \in C_m$에서 $H_2(C_m, C_m - \{x\}) \cong \mathbb{Z}$임을 보여라.
2. $x = (0, t_0)$에서 $H_2(C_m, C_m - \{x\}) \cong \mathbb{Z}^{m-1}$임을 보여라.
3. $m \ne m'$이면 $C_m$과 $C_{m'}$은 위상동형이 아님을 보여라.
:::

:::solution
$C_m$은 $\mathbb{R}^3$의 부분공간이므로 하우스도르프 공간이다.

**1.** $\omega = z_0/|z_0|$라 하고 $W = \{(s\omega, t) : s > 0,\ t \in \mathbb{R}\}$로 두자. $C_m$에서 $z \ne 0$인 점 전체는 열린집합이고, 그 위에서 $z/|z|$는 유한집합 $\{\zeta : \zeta^m = 1\}$에 값을 갖는 연속함수이므로 $W$는 $C_m$의 열린집합이다. $W$는 $\mathbb{R}^2$의 열린집합 $\{(s, t) : s > 0\}$과 위상동형이다. [[local-homology-and-dimension|국소 호몰로지와 차원의 불변성]]의 (1)과 (2)에 의해 $H_2(C_m, C_m - \{x\}) \cong \mathbb{Z}$이다.

**2.** $(z, t)$를 $(z, t - t_0)$로 보내는 함수는 $C_m$의 자기 위상동형사상이므로 $x = 0$으로 두어도 된다. $C_m$은 $0$에 대하여 별 모양이므로 축약 호몰로지가 모두 영가군이고, [[relative-singular-homology|상대 특이 호몰로지와 긴 완전열]]의 (5)의 (ii)에 의해 $H_2(C_m, C_m - \{0\}) \cong \tilde{H}_1(C_m - \{0\})$이다. $C_m$은 양수를 곱하는 것에 닫혀 있으므로 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2)의 $H$를 제한한 것은 $C_m - \{0\}$에서 $J = C_m \cap \mathbb{S}^2$로의 변형 수축이다. 따라서 $H_2(C_m, C_m - \{0\}) \cong \tilde{H}_1(J)$이다.

$\mathbb{S}^2$의 두 점 $e_3 = (0, 1)$과 $-e_3$은 $J$에 든다. [[stereographic-projection|입체사영]]의 (3)에 의해 $(z, t)$를 $z/(1 - t)$로 보내는 함수는 $\mathbb{S}^2 - \{e_3\}$에서 $\mathbb{C}$로의 위상동형사상이다. $1 - t > 0$이므로 이것은 $A = J - \{e_3\}$을
$$
\begin{aligned}
T = \{z \in \mathbb{C} :\ &z = 0 \text{이거나} \\
&(z/|z|)^m = 1\}
\end{aligned}
$$
로 보낸다. $T$는 $0$에 대하여 별 모양이므로 $A$의 축약 호몰로지는 모두 영가군이다. $(z, t)$를 $(z, -t)$로 보내는 함수가 $A$를 $B = J - \{-e_3\}$으로 위상동형으로 보내므로 $B$도 그렇다.

$A$와 $B$는 $J$의 열린집합이고 $A \cup B = J$이다. $A \cap B$는 위의 함수로 $T - \{0\}$과 위상동형이고, 이것은 서로소인 반직선 $\{s\zeta : s > 0\}$($\zeta^m = 1$) $m$개이며 반직선마다 열린집합이고 경로연결이므로 경로 성분은 $m$개이다. 따라서 [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (1)에 의해 $H_0(A \cap B) \cong \mathbb{Z}^m$이고, 계수의 합이 $0$인 원소 전체인 $\tilde{H}_0(A \cap B)$는 $\mathbb{Z}^{m-1}$과 동형이다. [[singular-mayer-vietoris-sequence|특이 호몰로지의 마이어–비토리스 완전열]]의 (2)에 의해 $\tilde{H}_1(J) \cong \tilde{H}_0(A \cap B) \cong \mathbb{Z}^{m-1}$이다.

**3.** 위상동형사상 $h : C_m \to C_{m'}$이 있으면 모든 $x$에서 $H_2(C_m, C_m - \{x\}) \cong H_2(C_{m'}, C_{m'} - \{h(x)\})$이다. $C_m$의 점에서 나타나는 자유 계수의 집합은 1과 2에 의해 $\{1, m - 1\}$이고, $C_{m'}$에서는 $\{1, m' - 1\}$이다. [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (3)에 의해 두 집합은 같아야 하고, 그러면 $m - 1 = m' - 1$이다.
:::

:::exercise[한 점에서 만나는 두 구면과 만나지 않는 두 구면의 여집합]
$n \ge 1$이고 $0 \le k, l < n$이라 하자. $A, B \subseteq \mathbb{S}^n$이 각각 $\mathbb{S}^k$, $\mathbb{S}^l$과 위상동형이다. $R$는 단위원을 갖는 가환환이고 $Y = \mathbb{S}^n - (A \cup B)$로 둔다.
1. $A \cap B$가 한 점이면 $Y \ne \emptyset$이고 모든 $p$에서
   $$
   \begin{aligned}
   \tilde{H}_p(Y; R) \cong {}&\tilde{H}_p(\mathbb{S}^n - A; R) \\
   &\oplus \tilde{H}_p(\mathbb{S}^n - B; R)
   \end{aligned}
   $$
   임을 보여라.
2. $A \cap B = \emptyset$이면 $Y \ne \emptyset$이고, $\tilde{H}_p(Y; R)$는 $p \ne n - 1$에서 1의 오른쪽과 동형이며 $p = n - 1$에서 1의 오른쪽과 $R$의 직합과 동형임을 보여라.
3. $n = 2$이고 $k = l = 1$일 때 두 경우의 $\tilde{H}_0(Y; R)$와 $H_1(Y; R)$를 견주어라.
:::

:::solution
$U = \mathbb{S}^n - A$, $V = \mathbb{S}^n - B$로 두자. $A$와 $B$는 콤팩트하므로 닫힌집합이고 $U$, $V$는 열린집합이다. $U \cap V = Y$, $U \cup V = \mathbb{S}^n - (A \cap B)$이다. [[complements-of-balls-and-spheres|구면에서 공과 구면을 뺀 여집합]]의 (3)에 의해 $U$와 $V$는 공집합이 아니고, $\tilde{H}_p(U; R)$는 $p = n - k - 1$에서 $R$와 동형이며 다른 $p$에서 영가군이다. $V$에서는 $k$를 $l$로 바꾼다.

*$Y \ne \emptyset$.* $A \cap B$가 한 점이면 그 항목의 (1)의 (i)에 의해 $U \cup V$는 $\mathbb{R}^n$과 위상동형이고, $A \cap B = \emptyset$이면 $U \cup V = \mathbb{S}^n$이다. $n \ge 1$이므로 두 경우 모두 연결공간이다. $Y = \emptyset$이면 $U$와 $V$가 그 분리가 되어 모순이다.

따라서 [[singular-mayer-vietoris-sequence|특이 호몰로지의 마이어–비토리스 완전열]]의 (2)를 쓸 수 있다.
$$
\begin{gathered}
\tilde{H}_{p+1}(U; R) \oplus \tilde{H}_{p+1}(V; R) \\
\to \tilde{H}_{p+1}(U \cup V; R) \to \tilde{H}_p(Y; R) \\
\to \tilde{H}_p(U; R) \oplus \tilde{H}_p(V; R) \\
\to \tilde{H}_p(U \cup V; R)
\end{gathered}
$$

**1.** $U \cup V$는 $\mathbb{R}^n$과 위상동형이므로 축약 호몰로지가 모두 영가군이다. 그러므로 가운데 준동형 $\tilde{H}_p(Y; R) \to \tilde{H}_p(U; R) \oplus \tilde{H}_p(V; R)$는 모든 $p$에서 동형사상이다.

**2.** $\tilde{H}_q(\mathbb{S}^n; R)$는 $q = n$에서만 영가군이 아니고 $R$와 동형이다. $n - k - 1$과 $n - l - 1$은 $n$보다 작으므로 $\tilde{H}_n(U; R)$와 $\tilde{H}_n(V; R)$는 영가군이다. $p \ne n - 1$이고 $p \ne n$이면 $\tilde{H}_{p+1}(\mathbb{S}^n; R)$와 $\tilde{H}_p(\mathbb{S}^n; R)$가 영가군이므로 1과 같다. $p = n$이면 $\tilde{H}_{n+1}(\mathbb{S}^n; R)$와 $\tilde{H}_n(U; R) \oplus \tilde{H}_n(V; R)$가 영가군이므로 $\tilde{H}_n(Y; R)$도 영가군이고, 1의 오른쪽도 영가군이다. $p = n - 1$이면
$$
\begin{aligned}
0 &\to \tilde{H}_n(\mathbb{S}^n; R) \to \tilde{H}_{n-1}(Y; R) \\
&\to \tilde{H}_{n-1}(U; R) \oplus \tilde{H}_{n-1}(V; R) \to 0
\end{aligned}
$$
은 짧은 완전열이다. 오른쪽 가군에는 길이 $2$ 이하인 기저가 있으므로 [[split-exact-sequence|갈라지는 짧은 완전열]]의 (4)와 (1)에 의해 가운데 가군은 양쪽의 직합과 동형이다.

**3.** $n - k - 1 = n - l - 1 = 0$이다. 두 경우 모두 $\tilde{H}_0(Y; R) \cong R^2$이다. $H_1(Y; R)$는 두 원이 한 점에서 만나면 영가군이고, 만나지 않으면 $n - 1 = 1$이므로 $R$와 동형이다. 여집합의 경로 성분은 두 경우 모두 셋이지만, 만나지 않는 두 원 사이에는 1차 호몰로지가 남는다.
:::

:::exercise[유클리드 공간 안의 닫힌 초곡면]
$n \ge 2$이고 $S \subseteq \mathbb{R}^n$이 $\mathbb{R}^{n-1}$과 위상동형이라 하자.
1. $S$가 $\mathbb{R}^n$의 닫힌집합이면 $\mathbb{R}^n - S$의 연결 성분은 정확히 둘이고, $\mathbb{R}^n$에서 두 성분의 경계는 모두 $S$임을 보여라.
2. 닫힌집합이라는 가정을 빼면 1의 결론이 성립하지 않는 $S$를 $n \ge 2$마다 하나씩 찾아라.
:::

:::solution
**1.** $N$은 구면의 점 $e_{n+1} \in \mathbb{S}^n$이고 $\sigma : \mathbb{S}^n - \{N\} \to \mathbb{R}^n$은 $N$에서의 입체사영, 곧 [[complements-of-balls-and-spheres|구면에서 공과 구면을 뺀 여집합]]의 (1)의 (i)의 $\sigma_N$에 좌표를 이은 것이라 하자. $N' = e_n \in \mathbb{S}^{n-1}$에서도 같은 방식으로 $\sigma' : \mathbb{S}^{n-1} - \{N'\} \to \mathbb{R}^{n-1}$을 둔다($n - 1 \ge 1$). 그 항목의 역함수의 식에서 $v$에 대응하는 점의 $N$ 방향 좌표는 $1 - 2/(\lVert v \rVert^2 + 1)$이다. 그러므로 구면의 점이 $N$에 가까워지는 것은 $\sigma$의 값의 노름이 한없이 커지는 것과 같고, $N'$과 $\sigma'$에서도 그렇다.

*한 점 더하기.* $h : \mathbb{R}^{n-1} \to S$를 위상동형사상이라 하고 $S' = \sigma^{-1}(S) \cup \{N\}$으로 두자. $g : \mathbb{S}^{n-1} \to S'$을 $g(N') = N$이고 다른 점에서 $g = \sigma^{-1} \circ h \circ \sigma'$인 전단사로 정한다. $g$는 $N'$ 밖에서 연속이다. $r > 0$이면 $S \cap \{x : \lVert x \rVert \le r\}$는 $\mathbb{R}^n$의 유계인 닫힌집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트하고, $h^{-1}$으로 옮긴 집합도 콤팩트하므로 유계이다. 곧 $\lVert u \rVert$가 충분히 크면 $\lVert h(u) \rVert > r$이다. 따라서 $g$는 $N'$에서도 연속이다. $\mathbb{S}^{n-1}$은 콤팩트하고 $S'$은 하우스도르프 공간이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)에 의해 $g$는 위상동형사상이다.

*성분과 경계.* [[topological-jordan-brouwer-theorem|조르당–브라우어 분리 정리 (연속인 경우)]]의 (1)과 (2)에 의해 $\mathbb{S}^n - S'$의 연결 성분은 정확히 둘 $U$, $V$이고, 둘은 $\mathbb{S}^n$의 열린집합이며 $\mathbb{S}^n$에서 경계는 모두 $S'$이다. $\sigma$는 $\mathbb{S}^n - S'$을 $\mathbb{R}^n - S$로 위상동형으로 보내므로 $\mathbb{R}^n - S$의 연결 성분은 $\sigma(U)$와 $\sigma(V)$이다. $U$의 $\mathbb{S}^n$에서의 폐포는 $U \cup S'$이므로 $\mathbb{S}^n - \{N\}$에서의 폐포는 $U \cup \sigma^{-1}(S)$이고, $\mathbb{R}^n$에서 $\sigma(U)$의 폐포는 $\sigma(U) \cup S$이다. $\sigma(U)$는 열린집합이고 $S$와 만나지 않으므로 그 경계는 $S$이다. $V$에도 같은 논증을 쓴다.

**2.** $S = (-1, 1)^{n-1} \times \{0\}$으로 두자. $s$를 $s/(1 - |s|)$로 보내는 함수는 $(-1, 1)$에서 $\mathbb{R}$로의 위상동형사상이고 그 역함수는 $s$를 $s/(1 + |s|)$로 보내므로, 좌표마다 쓰면 $S$는 $\mathbb{R}^{n-1}$과 위상동형이다.

$\mathbb{R}^n - S$가 경로연결임을 보인다. 점 $q = (2, 0, \dots, 0)$은 $S$에 들지 않고($n \ge 2$), $x = (x', x_n) \notin S$라 하자. $x_n \ne 0$이면 $x$와 $q$를 잇는 선분의 점은 $q$를 빼면 마지막 좌표가 $0$이 아니므로 $S$와 만나지 않는다. $x_n = 0$이면 $x' \notin (-1, 1)^{n-1}$이므로 $x$에서 $(x', 1)$로 가는 선분이 $S$와 만나지 않고, $(x', 1)$에서 $q$로 가는 선분도 그렇다. 따라서 $\mathbb{R}^n - S$는 경로연결이고 연결 성분은 하나이다. $S$는 닫힌집합이 아니다.
:::
