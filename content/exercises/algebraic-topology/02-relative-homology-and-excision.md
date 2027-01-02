---
written_by: Claude
status: reviewed
sources:
  - ref: chen-napkin
    loc: "The long exact sequence 장, A few harder problems to think about 절, tex/homology/long-exact.tex:679–703"
    note: "ℝⁿ 에서 점 p개를 뺀 공간의 축약 호몰로지를 구하는 문제이다. 문제 '구면과 점 m개의 쌍'은 점을 빼는 대신 구면과 그 점들의 쌍을 본다."
  - ref: chen-napkin
    loc: "Bonus: Cellular homology 장, A few harder problems to think about 절, tex/homology/cellular.tex:668–673"
    note: "전사가 아닌 구면의 자기 사상은 차수가 0 이라는 문제이다. 문제 '둘레에서 0 아닌 수로 작용하는 공의 사상'은 같은 생각을 공과 경계 구면의 쌍에 쓴다."
added: 2027-01-02
---

:::exercise[구면과 점 m개의 쌍]
$n \ge 1$, $m \ge 1$은 정수이고 $A$는 $\mathbb{S}^n$의 서로 다른 점 $m$개의 집합이다. $R$는 단위원을 갖는 가환환이다.
1. $n \ge 2$일 때 모든 $p$에서 $H_p(\mathbb{S}^n, A; R)$를 구하라.
2. $n = 1$일 때 모든 $p$에서 $H_p(\mathbb{S}^1, A; R)$를 구하라.
:::

:::solution
$A = \{a_1, \dots, a_m\}$은 이산공간이고 경로 성분은 한 점 집합들이다. [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (4)의 (iii)과 [[singular-homology|특이 호몰로지와 함자성]]의 (3)에 의해 $p \ne 0$이면 $H_p(A; R)$는 영가군이고, $H_0(A; R)$는 $[a_1], \dots, [a_m]$을 기저로 갖는다. $\tilde{H}_0(A; R)$는 계수의 합이 $0$인 원소 전체이므로 $[a_k] - [a_m]$($1 \le k < m$)을 기저로 갖고 $R^{m-1}$과 동형이다.

$A \ne \emptyset$이므로 [[relative-singular-homology|상대 특이 호몰로지와 긴 완전열]]의 (5)에 의해
$$
\begin{gathered}
\tilde{H}_p(A; R) \to \tilde{H}_p(\mathbb{S}^n; R) \\
\to H_p(\mathbb{S}^n, A; R) \\
\to \tilde{H}_{p-1}(A; R) \to \tilde{H}_{p-1}(\mathbb{S}^n; R)
\end{gathered}
$$
은 완전하다. [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (1)에 의해 $\tilde{H}_p(\mathbb{S}^n; R)$는 $p = n$에서 $R$와 동형이고 다른 $p$에서 영가군이다.

**1.** $n \ge 2$이므로 $\tilde{H}_0(\mathbb{S}^n; R)$와 $\tilde{H}_1(\mathbb{S}^n; R)$는 영가군이고 $H_1(\mathbb{S}^n, A; R) \cong \tilde{H}_0(A; R) \cong R^{m-1}$이다. $p \ne 1$이면 $\tilde{H}_{p-1}(A; R)$가 영가군이다. 이때 $p \ne 0$이면 $\tilde{H}_p(A; R)$도 영가군이어서 $H_p(\mathbb{S}^n, A; R) \cong \tilde{H}_p(\mathbb{S}^n; R)$이고, $p = 0$이면 $\tilde{H}_0(\mathbb{S}^n; R)$가 영가군이므로 $H_0(\mathbb{S}^n, A; R)$도 영가군이다. 정리하면
$$
H_p(\mathbb{S}^n, A; R) \cong \begin{cases} R^{m-1} & (p = 1) \\ R & (p = n) \end{cases}
$$
이고 다른 $p$에서는 영가군이다.

**2.** $n = 1$이고 $p \ne 1$이면 $\tilde{H}_p(\mathbb{S}^1; R)$와 $\tilde{H}_{p-1}(A; R)$가 모두 영가군이므로 $H_p(\mathbb{S}^1, A; R)$는 영가군이다. $p = 1$이면 $\tilde{H}_1(A; R)$와 $\tilde{H}_0(\mathbb{S}^1; R)$가 영가군이므로
$$
\begin{aligned}
0 &\to \tilde{H}_1(\mathbb{S}^1; R) \to H_1(\mathbb{S}^1, A; R) \\
&\to \tilde{H}_0(A; R) \to 0
\end{aligned}
$$
은 짧은 완전열이다. 오른쪽 가군에 길이 $m - 1$인 기저가 있으므로 [[split-exact-sequence|갈라지는 짧은 완전열]]의 (4)와 (1)에 의해 $H_1(\mathbb{S}^1, A; R) \cong R \oplus R^{m-1} \cong R^m$이다.
:::

:::exercise[상수 단체의 세분]
$X$가 위상공간이고 $x \in X$라 하자. $p \ge 0$일 때 모든 값이 $x$인 특이 $p$-단체를 $c^p$로 쓴다. $\operatorname{Sd}$와 $T$는 세분 작용소와 그 사슬 호모토피이다.
1. 모든 $p \ge 0$에서 $\operatorname{Sd}(c^p)$와 $T(c^p)$를 구하라.
2. $p \ge 1$일 때 $\partial T(c^p) + T(\partial c^p) = \operatorname{Sd}(c^p) - c^p$가 성립함을 1의 답으로 확인하라.
:::

:::solution
**1.** 특이 단체의 계수를 모두 더한 값을 $|c|$로 쓰자. [[singular-subdivision|특이 사슬의 세분]]의 정의에 의해 $\operatorname{Sd}(c^p) = (c^p)_\sharp(\operatorname{Sd}\iota_p)$이고, $\Delta^p$의 어느 단체 $\tau$에서도 $c^p \circ \tau$는 상수 단체이다. 그러므로 $s_p = |\operatorname{Sd}\iota_p|$, $t_p = |T\iota_p|$로 두면
$$
\begin{aligned}
\operatorname{Sd}(c^p) &= s_p\,c^p, \\
T(c^p) &= t_p\,c^{p+1}
\end{aligned}
$$
이다.

$\operatorname{cone}_b$는 단체 하나를 단체 하나로 보내므로 $|\cdot|$를 바꾸지 않는다. $p$-단체 $\sigma$에서 $|\partial\sigma| = \sum_{i=0}^{p}(-1)^i$은 $p$가 짝수이면 $1$, 홀수이면 $0$이다. $\operatorname{Sd}$와 $T$는 자연스러우므로 $(p-1)$-단체마다 $|\cdot|$의 값에 $s_{p-1}$, $t_{p-1}$을 곱한다. 따라서 $p \ge 1$에서
$$
\begin{aligned}
s_p &= \begin{cases} s_{p-1} & (p \text{는 짝수}) \\ 0 & (p \text{는 홀수}), \end{cases} \\
t_p &= \begin{cases} s_p - 1 - t_{p-1} & (p \text{는 짝수}) \\ s_p - 1 & (p \text{는 홀수}) \end{cases}
\end{aligned}
$$
이다. $s_0 = 1$, $t_0 = 0$에서 시작하면 $s_1 = 0$이고, 귀납으로 모든 $p \ge 1$에서 $s_p = 0$이다. 그러면 $p$가 홀수일 때 $t_p = -1$이고, $p \ge 2$가 짝수일 때 $t_p = -1 - (-1) = 0$이다. 답은 다음과 같다.
$$
\begin{aligned}
\operatorname{Sd}(c^p) &= \begin{cases} c^0 & (p = 0) \\ 0 & (p \ge 1), \end{cases} \\
T(c^p) &= \begin{cases} 0 & (p \text{는 짝수}) \\ -c^{p+1} & (p \text{는 홀수}) \end{cases}
\end{aligned}
$$

**2.** $p \ge 1$이므로 오른쪽은 $-c^p$이다. 또 $\partial c^p$는 $p$가 짝수이면 $c^{p-1}$, 홀수이면 $0$이다.

$p$가 홀수이면 $\partial T(c^p) = -\partial c^{p+1} = -c^p$이고 $T(\partial c^p) = 0$이므로 합은 $-c^p$이다. $p$가 짝수이면 $T(c^p) = 0$이고 $T(\partial c^p) = T(c^{p-1}) = -c^p$이므로 합은 $-c^p$이다.
:::

:::exercise[열린집합 셋으로 덮인 공간]
$R$는 단위원을 갖는 가환환이다. $X$가 열린집합 $A$, $B$, $C$의 합집합이고, 여섯 집합 $A$, $B$, $C$, $A \cap B$, $B \cap C$, $A \cap C$가 모두 공집합이 아니며 그 축약 호몰로지가 모든 차수에서 영가군이라 하자. $D = A \cap B \cap C$로 둔다.
1. $D \ne \emptyset$이면 모든 $p$에서 $\tilde{H}_p(X; R) \cong \tilde{H}_{p-2}(D; R)$임을 보여라.
2. $D = \emptyset$이면 $\tilde{H}_1(X; R) \cong R$이고 다른 $p$에서는 $\tilde{H}_p(X; R)$가 영가군임을 보여라.
3. $R = \mathbb{Z}$라 하자. $\mathbb{S}^2$가 이런 $A$, $B$, $C$로 덮이면 $D$의 경로 성분은 정확히 둘임을 보여라.
:::

:::solution
[[singular-mayer-vietoris-sequence|특이 호몰로지의 마이어–비토리스 완전열]]의 (2)를 되풀이해 쓴다. 두 열린집합은 자기 자신이 내부이므로 그 항목의 가정을 만족한다.

먼저 $A \cap B \ne \emptyset$이고 $A$, $B$의 축약 호몰로지가 모두 영가군이므로 $\tilde{H}_p(A \cup B; R) \cong \tilde{H}_{p-1}(A \cap B; R)$이고, 이것은 모든 $p$에서 영가군이다. 다음으로
$$
\begin{aligned}
E &= (A \cup B) \cap C \\
&= (A \cap C) \cup (B \cap C)
\end{aligned}
$$
는 공집합이 아니고, $A \cup B$와 $C$의 축약 호몰로지가 모두 영가군이므로 모든 $p$에서
$$
\tilde{H}_p(X; R) \cong \tilde{H}_{p-1}(E; R)
$$
이다. $E$는 두 열린집합 $A \cap C$, $B \cap C$의 합집합이고 그 교집합은 $D$이다.

**1.** $D \ne \emptyset$이면 $E$에도 같은 항목의 (2)를 써서 $\tilde{H}_{p-1}(E; R) \cong \tilde{H}_{p-2}(D; R)$이다.

**2.** $D = \emptyset$이면 $E$는 서로소인 두 열린집합의 합집합이므로 [[singular-homology|특이 호몰로지와 함자성]]의 (5)에 의해 $H_q(E; R) \cong H_q(A \cap C; R) \oplus H_q(B \cap C; R)$이다. $q \ne 0$이면 이것은 영가군이다. $x \in A \cap C$, $y \in B \cap C$를 잡으면, 두 집합의 $\tilde{H}_0$이 영가군이므로 그 항목의 (4)에 의해 $H_0(E; R)$는 $[x]$, $[y]$를 기저로 갖는다. $\varepsilon$의 값이 $0$인 원소는 $r([x] - [y])$이므로 $\tilde{H}_0(E; R) \cong R$이다. 따라서 $\tilde{H}_p(X; R) \cong \tilde{H}_{p-1}(E; R)$는 $p = 1$에서 $R$와 동형이고 다른 $p$에서 영가군이다.

**3.** [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (1)에 의해 $\tilde{H}_2(\mathbb{S}^2; \mathbb{Z}) \cong \mathbb{Z}$이므로 2의 경우가 아니고 $D \ne \emptyset$이다. 1에 의해 $\tilde{H}_0(D; \mathbb{Z}) \cong \mathbb{Z}$이고, 특이 호몰로지와 함자성의 (4)에 의해 $H_0(D; \mathbb{Z}) \cong \mathbb{Z}^2$이다.

[[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (1)에 의해 이 가군은 경로 성분의 집합 위의 자유 가군과 동형이다. 경로 성분이 셋 이상이면 그 가운데 셋의 류가 일차독립이고, 이것은 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (2)에 어긋난다. 그러므로 경로 성분은 유한 개이고, 그 항목의 (3)에 의해 정확히 둘이다.
:::

:::exercise[부분공간 둘을 뺀 쌍]
$n \ge 2$이고 $L$, $M$은 $\mathbb{R}^n$의 부분공간이며 차원이 각각 $k \ge 1$, $l \ge 1$이고 $L \cap M = \{0\}$이라 하자. $R$는 단위원을 갖는 가환환이다.
1. $H_p(\mathbb{R}^n, \mathbb{R}^n - L; R)$는 $p = n - k$이면 $R$와 동형이고 다른 $p$에서는 영가군임을 보여라.
2. $u_p$를 $n - k$, $n - l$, $n - 1$의 세 수 가운데 $p$와 같은 것의 개수라 하자. 모든 $p$에서 $H_p(\mathbb{R}^n, \mathbb{R}^n - (L \cup M); R) \cong R^{u_p}$임을 보여라.
3. $\mathbb{R}^3$에서 $L$이 직선, $M$이 $L$을 품지 않는 평면일 때와, $L$과 $M$이 서로 다른 직선일 때의 답을 각각 적어라.
:::

:::solution
$L \cap M = \{0\}$이고 $l \ge 1$이므로 $L \ne \mathbb{R}^n$이고 $k \le n - 1$이다. 같은 까닭으로 $l \le n - 1$이다.

**1.** $q(x) = x - \operatorname{proj}_L x$는 $L^\perp$로 가는 연속인 선형사상이고, $q(x) = 0$인 것은 정확히 $x \in L$일 때이다([[orthogonal-projection|직교사영]]의 (4)). $S = \{v \in L^\perp : \lVert v \rVert = 1\}$로 두자. $\mathbb{R}^n - L$의 점 $x$와 $t \in [0, 1]$에서
$$
H(x, t) = (1 - t)x + t\,\frac{q(x)}{\lVert q(x) \rVert}
$$
로 두면 $q(H(x, t)) = \bigl(1 - t + t\lVert q(x) \rVert^{-1}\bigr)q(x) \ne 0$이므로 $H$의 값은 $\mathbb{R}^n - L$에 든다. $H(x, 1) \in S$이고, $x \in S$이면 $q(x) = x$이므로 $H(x, t) = x$이다. 따라서 $\mathbb{R}^n - L$은 $S$로 변형 수축된다. $L^\perp$의 차원은 $n - k \ge 1$이고, $L^\perp$의 정규직교 기저로 좌표를 잡으면 $S$는 $\mathbb{S}^{n-k-1}$과 위상동형이다.

$\mathbb{R}^n$은 볼록하므로 모든 축약 호몰로지가 영가군이다. [[relative-singular-homology|상대 특이 호몰로지와 긴 완전열]]의 (5)의 (ii)와 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (3)에 의해
$$
\begin{aligned}
&H_p(\mathbb{R}^n, \mathbb{R}^n - L; R) \\
&\cong \tilde{H}_{p-1}(\mathbb{R}^n - L; R) \\
&\cong \tilde{H}_{p-1}(\mathbb{S}^{n-k-1}; R)
\end{aligned}
$$
이고, [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (1)에 의해 이것은 $p = n - k$에서 $R$와 동형이고 다른 $p$에서 영가군이다.

**2.** $U = \mathbb{R}^n - L$, $V = \mathbb{R}^n - M$으로 두자. 부분공간은 닫힌집합이므로 둘은 열린집합이고
$$
\begin{aligned}
U \cap V &= \mathbb{R}^n - (L \cup M), \\
U \cup V &= \mathbb{R}^n - \{0\}
\end{aligned}
$$
이다. $H_p(\mathbb{R}^n, W; R)$를 $h_p(W)$로 줄여 쓰면 [[singular-mayer-vietoris-sequence|특이 호몰로지의 마이어–비토리스 완전열]]의 (3)에 의해
$$
\begin{gathered}
h_{p+1}(U) \oplus h_{p+1}(V) \to h_{p+1}(U \cup V) \\
\to h_p(U \cap V) \to h_p(U) \oplus h_p(V) \\
\to h_p(U \cup V)
\end{gathered}
$$
는 완전하다. 공과 구면의 특이 호몰로지의 (2)와 (3)에 의해 $h_p(U \cup V)$는 $p = n$에서만 영가군이 아니고 $h_n(U \cup V) \cong R$이다. 한편 1에 의해 $h_p(U)$, $h_p(V)$가 영가군이 아닌 차수는 $n - k$와 $n - l$이고, 둘 다 $n - 1$ 이하이다. 그러므로 $h_p(U) \oplus h_p(V) \to h_p(U \cup V)$는 모든 $p$에서 영 준동형이다. $p \ne n$이면 공역이, $p = n$이면 정의역이 영가군이기 때문이다.

따라서 모든 $p$에서
$$
\begin{aligned}
0 &\to h_{p+1}(U \cup V) \to h_p(U \cap V) \\
&\to h_p(U) \oplus h_p(V) \to 0
\end{aligned}
$$
은 짧은 완전열이다. 오른쪽 가군에는 기저가 있으므로 [[split-exact-sequence|갈라지는 짧은 완전열]]의 (4)와 (1)에 의해 가운데 가군은 양쪽의 직합과 동형이다. $h_{p+1}(U \cup V)$는 $p = n - 1$에서 $R$ 하나를, $h_p(U)$와 $h_p(V)$는 각각 $p = n - k$와 $p = n - l$에서 $R$ 하나를 주므로 $h_p(U \cap V) \cong R^{u_p}$이다.

**3.** $L$이 직선이고 $M$이 평면이면 $k = 1$, $l = 2$이고 세 수는 $2$, $1$, $2$이다. 따라서 $H_1 \cong R$, $H_2 \cong R^2$이고 나머지는 영가군이다. $L$과 $M$이 서로 다른 직선이면 세 수가 모두 $2$이므로 $H_2 \cong R^3$이고 나머지는 영가군이다.
:::

:::exercise[둘레에서 0 아닌 수로 작용하는 공의 사상]
$n \ge 1$이고 $f : \mathbb{B}^n \to \mathbb{B}^n$이 $f(\mathbb{S}^{n-1}) \subseteq \mathbb{S}^{n-1}$인 연속함수라 하자. 단위원을 갖는 가환환 $R$에 대하여, 모든 $\xi \in H_n(\mathbb{B}^n, \mathbb{S}^{n-1}; R)$에서 $f_*\xi = r\xi$인 $r \in R$를 $r_R(f)$로 쓴다.
1. $\lVert b \rVert < 1$인 $b \in \mathbb{R}^n$마다 포함함수가 동형사상 $H_n(\mathbb{B}^n, \mathbb{S}^{n-1}; R) \to H_n(\mathbb{R}^n, \mathbb{R}^n - \{b\}; R)$를 유도함을 보여라.
2. 어떤 $R$에서 $r_R(f) \ne 0$이면 $f$는 전사임을 보여라.
3. $f$가 전사이지만 모든 $R$에서 $r_R(f) = 0$인 예를 $n = 1$에서 찾아라.
:::

:::solution
$r_R(f)$는 [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (5)에 의해 하나로 정해진다.

**1.** $\lVert x \rVert = 1$이고 $s \in [0, 1]$이면 $\lVert sb \rVert < 1$이므로 $x - sb \ne 0$이다. 그러므로 $(x, s)$를 $x - sb$로 보내는 함수는 쌍의 사상 $(\mathbb{B}^n, \mathbb{S}^{n-1}) \to (\mathbb{R}^n, \mathbb{R}^n - \{0\})$ 사이의 쌍의 호모토피이다. $s = 0$에서는 포함함수 $j_0$이고, $s = 1$에서는 포함함수 $j : (\mathbb{B}^n, \mathbb{S}^{n-1}) \to (\mathbb{R}^n, \mathbb{R}^n - \{b\})$와 평행이동 $\tau(x) = x - b$의 합성이다. [[relative-singular-homology|상대 특이 호몰로지와 긴 완전열]]의 (3)의 (iii)에 의해 $(j_0)_* = \tau_* \circ j_*$이다.

$(j_0)_*$는 공과 구면의 특이 호몰로지의 (3)에 의해 동형사상이다. $\tau$는 $(\mathbb{R}^n, \mathbb{R}^n - \{b\})$에서 $(\mathbb{R}^n, \mathbb{R}^n - \{0\})$으로의 위상동형사상이므로 $\tau_*$도 동형사상이다. 따라서 $j_*$는 동형사상이다.

**2.** $\lVert b \rVert < 1$이고 $b$가 $f$의 값이 아니라고 하자. 그러면 $j \circ f$의 값은 모두 $\mathbb{R}^n - \{b\}$에 들므로 $j \circ f$는 쌍 $(\mathbb{R}^n - \{b\}, \mathbb{R}^n - \{b\})$를 거치고, 이 쌍의 호몰로지는 영가군이다(상대 특이 호몰로지의 (1)의 (ii)). 따라서 $j_* \circ f_* = 0$이고, $j_*$가 단사이므로 $f_* = 0$이며 $r_R(f) = 0$이다.

그러므로 어떤 $R$에서 $r_R(f) \ne 0$이면 $\lVert b \rVert < 1$인 모든 $b$가 $f$의 값이다. $f(\mathbb{B}^n)$은 콤팩트 집합의 연속 상이므로 $\mathbb{R}^n$의 닫힌집합이다. $\lVert b \rVert = 1$이면 $b$는 $0 < t < 1$인 점 $tb \in f(\mathbb{B}^n)$들이 가까이 가는 점이므로 $b \in f(\mathbb{B}^n)$이다. 따라서 $f$는 전사이다.

**3.** $\mathbb{B}^1 = [-1, 1]$에서 $f(x) = 2|x| - 1$로 두자. $f(0) = -1$, $f(1) = 1$이므로 [[intermediate-value-theorem|중간값 정리]]에 의해 $f$는 전사이고, $f(1) = f(-1) = 1$이므로 $f(\mathbb{S}^0) \subseteq \mathbb{S}^0$이다. $\eta = [1] - [-1]$은 $\tilde{H}_0(\mathbb{S}^0; R)$의 원소이고, 공과 구면의 특이 호몰로지의 (5)에 의해 $r_R(f)\eta = (f_0)_*\eta = [1] - [1] = 0$이다. $[1]$과 $[-1]$은 $H_0(\mathbb{S}^0; R)$의 기저이므로 $r_R(f) = 0$이다.
:::

:::exercise[가군은 모두 같고 상대 호몰로지만 다른 두 쌍]
$X = \mathbb{C} - \{0\}$이고 $A = \mathbb{T}$, $A' = \{z \in \mathbb{C} : |z - 3| = 1\}$이라 하자. $R$는 단위원을 갖는 가환환이다.
1. $A'$은 $X$의 부분집합이고, 모든 $q$에서 $H_q(A; R) \cong H_q(A'; R)$임을 보여라.
2. 모든 $p$에서 $H_p(X, A; R)$와 $H_p(X, A'; R)$를 구하라.
3. 상대 특이 호몰로지의 (3)의 (iv)는 두 준동형이 동형사상이면 셋째도 동형사상이라고 한다. 이 예가 그 진술에 어긋나지 않는 까닭을 말하라.
:::

:::solution
**1.** $|z - 3| = 1$이면 $|z| \ge 2$이므로 $A' \subseteq X$이다. $z$를 $z + 3$으로 보내는 함수는 $A$에서 $A'$으로의 위상동형사상이므로 [[singular-homology|특이 호몰로지와 함자성]]의 (2)에 의해 호몰로지가 같다.

**2.** [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2)에 의해 $X$는 원 $A$로 변형 수축된다. 따라서 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (3)의 (ii)에 의해 포함함수는 모든 $q$에서 동형사상 $H_q(A; R) \to H_q(X; R)$를 유도한다. [[relative-singular-homology|상대 특이 호몰로지와 긴 완전열]]의 (2)에서 $H_p(X; R) \to H_p(X, A; R)$의 핵은 $H_p(X; R)$ 전체이고 $\delta_p$의 상은 $0$이므로, 모든 $p$에서 $H_p(X, A; R)$는 영가군이다.

$K = \{z : |z - 3| \le 1\}$은 $X$에 드는 볼록집합이고 $A' \subseteq K$이다. 포함함수 $A' \to X$는 $K$를 거치므로 $\tilde{H}_q(A'; R) \to \tilde{H}_q(X; R)$는 모든 $q$에서 영 준동형이다. 따라서 그 항목의 (5)에 의해
$$
\begin{aligned}
0 &\to \tilde{H}_p(X; R) \to H_p(X, A'; R) \\
&\to \tilde{H}_{p-1}(A'; R) \to 0
\end{aligned}
$$
은 모든 $p$에서 완전하다. $X$와 $A'$의 축약 호몰로지는 원의 것과 같아 [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (1)에 의해 차수 $1$에서만 $R$와 동형이다. 그러므로 $H_1(X, A'; R) \cong R$, $H_2(X, A'; R) \cong R$이고 다른 $p$에서는 영가군이다.

**3.** 그 진술은 쌍의 사상 $f$ 하나가 세 자리에 유도하는 준동형에 관한 것이다. 여기서는 $H_q(A; R) \cong H_q(A'; R)$인 동형사상과 $X$의 항등함수가 유도하는 동형사상이 따로 있을 뿐이고, 둘을 함께 주는 쌍의 사상은 없다. 그런 $f : (X, A) \to (X, A')$이 있으면 $H_p(X, A; R) \cong H_p(X, A'; R)$가 되어 2에 어긋난다. 가군이 차수마다 동형이라는 것만으로는 상대 호몰로지가 정해지지 않는다.
:::
