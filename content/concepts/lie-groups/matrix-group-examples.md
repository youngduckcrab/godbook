---
title: 닫힌 행렬군인 것과 아닌 것
title_en: Examples and Non-examples of Closed Matrix Groups
aliases: [하이젠베르크 군, 아핀 군, 유클리드 군, 치환행렬, Heisenberg group, Euclidean group]
kind: proposition
field: lie-groups
msc: ["22E15", "20G20"]
level: undergrad
summary: 하이젠베르크 군, 아핀변환의 군과 유클리드 군, 치환행렬로 옮긴 유한군은 닫힌 행렬군이다. 성분이 유리수인 가역행렬의 군은 닫힌 행렬군이 아니다. 대각성분이 exp(it), exp(iat)인 행렬의 군은 a 가 유리수이면 닫힌 행렬군이고 무리수이면 아니다.
requires: [closed-matrix-group, matrix-space-metric, rotation-group, rational-and-irrational-numbers, symmetric-group, group-homomorphism, group-isomorphism, subgroup-criteria, open-set-in-metric-space, invertible-matrix-over-a-field, cayley-theorem, rationals-are-dense, rational-numbers-field, sqrt2-is-irrational, determinant-over-a-field, addition-law-of-complex-exponential, periodicity-of-trigonometric-functions, floor-function, continuity-of-complex-exponential, heine-borel-on-reals, continuous-image-of-compact, archimedean-property, pigeonhole-principle]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "2장 1.1 Counterexamples, p.9–10; 2장 2.8 The Heisenberg group H, p.13; 2장 2.10 The Euclidean and Poincaré groups, p.14–15; 2장 8절 연습문제 1, p.22, 연습문제 10, p.24, 연습문제 15, p.25; 1장 5절 연습문제 2 (e), p.6; 4장 4절 Subgroups and Subalgebras, p.64"
    checked: original
    note: "출처 p.9–10 은 성분이 모두 유리수인 가역행렬의 군과, a 가 무리수일 때 대각성분이 e^{it}, e^{ita} 인 행렬의 군이 GL(n; ℂ) 와 GL(2, ℂ) 에서 닫혀 있지 않은 예라고 한다. 1장 연습문제 2 (e)는 성분이 모두 유리수인 GL(n; ℝ) 의 원소 전체가 부분군인지를 묻는다. (4)에 있는 것이다. 둘째 예에서 −I 에 얼마든지 가까이 갈 수 있다는 것은 'It is left to the reader to verify this.'라고 적고 연습문제 1 로 돌린다. 연습문제 1 은 a 가 무리수일 때 e^{2πina} (n 은 정수) 전체가 원에서 조밀함을 보이고 이 군의 닫힘이 실수 t, s 에 대한 diag(e^{it}, e^{is}) 전체임을 보이라고 한다. (5)의 증명은 −I 에 가까이 가는 부분을 비둘기집 원리로 채운다. 4장 p.64 는 같은 군의 닫힘을 다시 쓴다. p.13 은 하이젠베르크 군의 역행렬의 식을 적고 닫혀 있음을 말하며, 연습문제 10 은 이 군의 중심을 구하고 중심에 의한 몫군이 아벨군임을 보이라고 한다. p.14–15 는 유클리드 군을 거리를 보존하는 전단사 전체의 군으로 정의한 뒤 (2)의 행렬의 군과 동형이라고 하며, 거리를 보존하는 전단사가 직교행렬과 평행이동으로 쓰인다는 것은 증명 없이 적는다. 연습문제 15 는 평행이동 전체가 유클리드 군의 정규부분군이고 그 몫군이 O(n) 과 동형임을 보이라고 한다. 이 항목은 행렬의 군만 다룬다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
닫힌 행렬군은 [[closed-matrix-group|닫힌 행렬군]]의 뜻이고, 행렬 사이의 거리는 [[matrix-space-metric|행렬 공간의 노름과 거리]], $\operatorname{O}(n)$은 [[rotation-group|직교군과 회전군]], 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. $n$은 자연수이고, 대각성분이 차례로 $c_1, \dots, c_n$인 대각행렬을 $\operatorname{diag}(c_1, \dots, c_n)$으로 쓴다.

1. (하이젠베르크 군)
   $$
   \begin{aligned}
   \operatorname{Heis} = \Biggl\{ &\begin{pmatrix} 1 & a & b \\ 0 & 1 & c \\ 0 & 0 & 1 \end{pmatrix} \\
   &: a, b, c \in \mathbb{R} \Biggr\}
   \end{aligned}
   $$
   은 $M_{3 \times 3}(\mathbb{R})$에서 닫힌집합이고 닫힌 행렬군이다. 이것을 **하이젠베르크 군**(Heisenberg group)이라 한다. 세 수가 $a, b, c$인 원소에 $a', b', c'$인 원소를 오른쪽에 곱하면 세 수는 $a + a'$, $b + b' + ac'$, $c + c'$이 된다.
2. (아핀 군과 유클리드 군) $A \in M_{n \times n}(\mathbb{R})$와 $v \in \mathbb{R}^n$에 대하여
   $$
   \begin{pmatrix} A & v \\ 0 & 1 \end{pmatrix}
   $$
   은 왼쪽 위의 $n \times n$ 자리가 $A$, 마지막 열의 위 $n$개 성분이 $v$, 마지막 행이 $0, \dots, 0, 1$인 $(n + 1) \times (n + 1)$ 행렬이다. $A \in GL_n(\mathbb{R})$, $v \in \mathbb{R}^n$인 이런 행렬 전체는 닫힌 행렬군이고, $A \in \operatorname{O}(n)$, $v \in \mathbb{R}^n$인 이런 행렬 전체도 닫힌 행렬군이다. 앞의 것을 **아핀 군**(affine group), 뒤의 것을 **유클리드 군**(Euclidean group)이라 한다.
3. (유한군) $\sigma$가 [[symmetric-group|대칭군]] $S_n$의 원소일 때 $k$째 열이 모두 $e_{\sigma(k)}$인 $n \times n$ 실행렬을 $\sigma$의 **치환행렬**이라 하고 $P_\sigma$로 쓴다. $\sigma$에서의 값이 $P_\sigma$인 함수 $S_n \to GL_n(\mathbb{R})$는 단사인 [[group-homomorphism|군 준동형]]이다. 원소가 $n$개인 군은 모두 $n \times n$ 치환행렬로 이루어진 닫힌 행렬군과 [[group-isomorphism|동형]]이다.
4. (성분이 유리수인 행렬) $GL_n(\mathbb{R})$의 원소 가운데 성분이 모두 유리수인 것 전체는 $GL_n(\mathbb{R})$의 부분군이지만 닫힌 행렬군이 아니다.
5. (기울기) 실수 $a$에 대하여
   $$
   \begin{aligned}
   H_a = \{&\operatorname{diag}(\exp(it), \exp(iat)) \\
   &: t \in \mathbb{R}\}
   \end{aligned}
   $$
   로 쓰면 $H_a$는 $GL_2(\mathbb{C})$의 부분군이다.
   - (i) $a$가 유리수이면 $H_a$는 $M_{2 \times 2}(\mathbb{C})$에서 닫힌집합이고 닫힌 행렬군이다.
   - (ii) $a$가 무리수이면 $H_a$는 닫힌 행렬군이 아니다. 이때 $-I_2 \notin H_a$이지만, 모든 실수 $\varepsilon > 0$에 대하여 $\lVert B - (-I_2) \rVert_F < \varepsilon$인 $B \in H_a$가 있다.
6. (행렬식이 유리수인 행렬) $\{A \in GL_n(\mathbb{R}) : \det A \in \mathbb{Q},\ \det A > 0\}$은 $GL_n(\mathbb{R})$의 부분군이지만 닫힌 행렬군이 아니다.
:::

:::english
Closed matrix groups are in the sense of that entry, and the distance between matrices, $\operatorname{O}(n)$, and rational and irrational numbers are those of the corresponding entries. $n$ is a natural number, and $\operatorname{diag}(c_1, \dots, c_n)$ denotes the diagonal matrix with diagonal entries $c_1, \dots, c_n$ in this order.

1. (The Heisenberg group)
   $$
   \begin{aligned}
   \operatorname{Heis} = \Biggl\{ &\begin{pmatrix} 1 & a & b \\ 0 & 1 & c \\ 0 & 0 & 1 \end{pmatrix} \\
   &: a, b, c \in \mathbb{R} \Biggr\}
   \end{aligned}
   $$
   is closed in $M_{3 \times 3}(\mathbb{R})$ and is a closed matrix group. It is called the **Heisenberg group**. Multiplying the element with numbers $a, b, c$ on the right by the element with numbers $a', b', c'$ gives the element with numbers $a + a'$, $b + b' + ac'$, $c + c'$.
2. (Affine and Euclidean groups) For $A \in M_{n \times n}(\mathbb{R})$ and $v \in \mathbb{R}^n$,
   $$
   \begin{pmatrix} A & v \\ 0 & 1 \end{pmatrix}
   $$
   is the $(n + 1) \times (n + 1)$ matrix whose upper left $n \times n$ part is $A$, whose last column has $v$ as its upper $n$ entries, and whose last row is $0, \dots, 0, 1$. The set of all these matrices with $A \in GL_n(\mathbb{R})$ and $v \in \mathbb{R}^n$ is a closed matrix group, and so is the set of all these matrices with $A \in \operatorname{O}(n)$ and $v \in \mathbb{R}^n$. The former is called the **affine group** and the latter the **Euclidean group**.
3. (Finite groups) For an element $\sigma$ of the symmetric group $S_n$, the $n \times n$ real matrix whose $k$-th column is $e_{\sigma(k)}$ for every $k$ is called the **permutation matrix** of $\sigma$ and written $P_\sigma$. The function $S_n \to GL_n(\mathbb{R})$ whose value at $\sigma$ is $P_\sigma$ is an injective group homomorphism. Every group with $n$ elements is isomorphic to a closed matrix group consisting of $n \times n$ permutation matrices.
4. (Matrices with rational entries) The set of all elements of $GL_n(\mathbb{R})$ whose entries are all rational is a subgroup of $GL_n(\mathbb{R})$ but not a closed matrix group.
5. (Slopes) For a real number $a$ write
   $$
   \begin{aligned}
   H_a = \{&\operatorname{diag}(\exp(it), \exp(iat)) \\
   &: t \in \mathbb{R}\}.
   \end{aligned}
   $$
   Then $H_a$ is a subgroup of $GL_2(\mathbb{C})$.
   - (i) If $a$ is rational, $H_a$ is closed in $M_{2 \times 2}(\mathbb{C})$ and is a closed matrix group.
   - (ii) If $a$ is irrational, $H_a$ is not a closed matrix group. In this case $-I_2 \notin H_a$, but for every real $\varepsilon > 0$ there is a $B \in H_a$ with $\lVert B - (-I_2) \rVert_F < \varepsilon$.
6. (Matrices with rational determinant) $\{A \in GL_n(\mathbb{R}) : \det A \in \mathbb{Q},\ \det A > 0\}$ is a subgroup of $GL_n(\mathbb{R})$ but not a closed matrix group.
:::

## 직관

(1)–(3)의 군은 "어떤 성분은 $0$이나 $1$이다", "이 부분은 직교행렬이다"처럼 가까이 다가가도 깨지지 않는 조건으로 정해집니다. 반대로 "유리수이다"라는 조건은 깨집니다. 유리수를 따라 $\sqrt{2}$에 얼마든지 가까이 갈 수 있기 때문입니다. (4)와 (6)이 그런 경우입니다.

(5)는 눈에 덜 보입니다. 시계의 두 바늘을 생각해 봅시다. 한 바늘은 속도 $1$로, 다른 바늘은 속도 $a$로 돕니다. $H_a$는 두 바늘이 함께 나타내는 위치 전체입니다. $a$가 유리수이면 얼마 뒤 두 바늘이 처음 위치로 함께 돌아와 같은 움직임을 되풀이합니다. $a$가 무리수이면 두 바늘은 처음 위치로 함께 돌아오지 않습니다. 두 바늘이 동시에 정반대를 가리키는 순간도 없지만, 그 위치에 얼마든지 가까워지는 순간은 있습니다. 그 "가까워지지만 닿지 않는" 위치가 $-I_2$이고, 이것이 $H_a$가 닫혀 있지 않은 까닭입니다.

## 증명

:::idea
(1)–(3)은 부분군인지를 곱을 계산해 확인하고, 닫혀 있는지를 성분의 조건이나 유한성으로 확인한다. (4)와 (6)은 $\sqrt{2}$에 유리수로 다가간다. (5)의 (ii)는 $t$를 $\pi$의 홀수 배로 두어 첫 성분을 $-1$로 맞춘 뒤, 비둘기집 원리로 둘째 성분을 $-1$ 가까이로 보낸다.
:::

:::hint[(5)의 (ii)에서 첫 성분 맞추기]
$t = (2k + 1)\pi$이면 $\exp(it) = -1$이다. $k$가 정수 전체를 움직일 때 $\exp(iat)$가 $-1$에 얼마나 가까워질 수 있는지만 보면 된다.
:::

:::hint[작은 회전 찾기]
실수 $a \cdot 0, a \cdot 1, \dots, a \cdot N$의 소수 부분을 길이 $1/N$인 구간 $N$개에 나누어 넣으면 둘이 같은 구간에 든다. 그 둘의 차에서 정수에 아주 가까운 $ak_0$을 얻는다.
:::

:::proof
"노름의 ($n$)"은 [[matrix-space-metric|행렬 공간의 노름과 거리]], "판정"은 [[closed-matrix-group|닫힌 행렬군]]의 (1)이다. 노름의 (3)의 (ii)에 의해 행렬에 그 $(j, k)$ 성분을 대응시키는 함수는 연속이므로, 성분 몇 개가 정해진 값인 행렬 전체는 닫힌집합들의 유한 개의 교집합이라 닫힌집합이다.

**(1)의 증명.** 곱의 식은
$$
\begin{aligned}
&\begin{pmatrix} 1 & a & b \\ 0 & 1 & c \\ 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & a' & b' \\ 0 & 1 & c' \\ 0 & 0 & 1 \end{pmatrix} \\
&= \begin{pmatrix} 1 & a + a' & b' + ac' + b \\ 0 & 1 & c + c' \\ 0 & 0 & 1 \end{pmatrix}
\end{aligned}
$$
에서 나온다. $a' = -a$, $c' = -c$, $b' = ac - b$로 두면 곱은 $I_3$이고, 순서를 바꾸어 곱해도 $b + b' + a'c = b + (ac - b) - ac = 0$이므로 $I_3$이다. 따라서 $\operatorname{Heis}$의 원소는 가역이고 역행렬이 $\operatorname{Heis}$에 들며, $I_3 \in \operatorname{Heis}$이므로 $\operatorname{Heis}$는 부분군이다([[subgroup-criteria|부분군 판정법]]의 (1)). $\operatorname{Heis}$는 여섯 성분의 값이 정해진 행렬 전체이므로 $M_{3 \times 3}(\mathbb{R})$에서 닫힌집합이고, 판정에 의해 닫힌 행렬군이다.

**(2)의 증명.** 행렬의 곱의 정의에 의해
$$
\begin{aligned}
&\begin{pmatrix} A & v \\ 0 & 1 \end{pmatrix} \begin{pmatrix} B & w \\ 0 & 1 \end{pmatrix} \\
&= \begin{pmatrix} AB & Aw + v \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
이다. $G = GL_n(\mathbb{R})$이거나 $G = \operatorname{O}(n)$이라 하고, $A \in G$, $v \in \mathbb{R}^n$인 이런 행렬 전체를 $\widehat{G}$로 쓰자(이 증명에서만 쓴다). $G$가 군이므로 $\widehat{G}$는 곱에 대해 닫혀 있고, $A$, $v$로 만든 행렬의 역행렬은 $A^{-1}$, $-A^{-1}v$로 만든 행렬이며, $I_{n+1} \in \widehat{G}$이다. 따라서 $\widehat{G}$는 $GL_{n+1}(\mathbb{R})$의 부분군이다.

$X \in GL_{n+1}(\mathbb{R})$에 $\widehat{G}$의 원소로 얼마든지 가까이 갈 수 있다고 하자. 마지막 행이 $0, \dots, 0, 1$인 행렬 전체는 닫힌집합이고 $\widehat{G}$를 포함하므로 $X$도 거기에 든다([[open-set-in-metric-space]]의 (3)). $X$가 $A$와 $v$로 만든 행렬이라 하자. $x \in \mathbb{R}^n$이 $Ax = 0$이면, 위 $n$개 성분이 $x$이고 마지막 성분이 $0$인 벡터를 $X$가 $0$으로 보내므로 $X$가 가역이라는 것에서 $x = 0$이다. 따라서 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $A \in GL_n(\mathbb{R})$이다. $G = GL_n(\mathbb{R})$이면 $X \in \widehat{G}$이다. $G = \operatorname{O}(n)$이면, $B \in \operatorname{O}(n)$과 $w$로 만든 행렬과 $X$의 거리가 $\varepsilon$보다 작을 때 $\lVert B - A \rVert_F < \varepsilon$이므로 $A$에 $\operatorname{O}(n)$의 원소로 얼마든지 가까이 갈 수 있고, $\operatorname{O}(n)$이 닫힌 행렬군이므로 $A \in \operatorname{O}(n)$, 곧 $X \in \widehat{G}$이다. 판정에 의해 $\widehat{G}$는 닫힌 행렬군이다.

**(3)의 증명.** 모든 $k$에서 $P_\sigma e_k = e_{\sigma(k)}$이다. $\sigma, \tau \in S_n$이면 $P_\sigma P_\tau e_k = P_\sigma e_{\tau(k)} = e_{\sigma(\tau(k))} = P_{\sigma\tau} e_k$이므로 두 행렬의 $k$째 열이 모두 같고 $P_\sigma P_\tau = P_{\sigma\tau}$이다. 항등치환의 치환행렬은 $I_n$이므로 $P_\sigma P_{\sigma^{-1}} = P_{\sigma^{-1}} P_\sigma = I_n$이고 $P_\sigma \in GL_n(\mathbb{R})$이다. $P_\sigma = P_\tau$이면 모든 $k$에서 $e_{\sigma(k)} = e_{\tau(k)}$이므로 $\sigma = \tau$이다. 따라서 단사인 준동형이다.

$G$가 원소가 $n$개인 군이면 [[cayley-theorem|케일리 정리]]의 (3)에 의해 $G$는 $S_n$의 어떤 부분군 $K$와 동형이다. $\{P_\sigma : \sigma \in K\}$는 $K$와 동형인 $GL_n(\mathbb{R})$의 부분군이고([[group-isomorphism|군의 동형]]의 (3)의 (iv)와 (4)) 유한집합이므로 [[closed-matrix-group|닫힌 행렬군]]의 (2)에 의해 닫힌 행렬군이다.

**(4)의 증명.** 이 집합을 $\Gamma$라 하자. $I_n \in \Gamma$이고, 유리수의 합과 곱은 유리수이므로([[rationals-are-dense|유리수의 조밀성]]의 (1)) $\Gamma$는 곱에 대해 닫혀 있다. $A \in \Gamma$라 하자. $A$는 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 행렬이기도 하고, $Ax = 0$인 $x \in \mathbb{Q}^n$은 $A$가 $\mathbb{R}$ 위에서 가역이므로 $0$뿐이다. 따라서 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $AB = BA = I_n$이고 성분이 유리수인 행렬 $B$가 있고, 역행렬은 하나뿐이므로 $A^{-1} = B \in \Gamma$이다. 따라서 $\Gamma$는 부분군이다.

$X = \operatorname{diag}(\sqrt{2}, 1, \dots, 1)$이라 하자. $\varepsilon > 0$이면 $\sqrt{2} < r < \sqrt{2} + \varepsilon$인 유리수 $r$이 있고(같은 항목의 (2)), $\operatorname{diag}(r, 1, \dots, 1) \in \Gamma$와 $X$의 거리는 $r - \sqrt{2} < \varepsilon$이다. $X \in GL_n(\mathbb{R})$이지만 $\sqrt{2}$는 [[sqrt2-is-irrational|무리수]]이므로 $X \notin \Gamma$이다. 판정에 의해 $\Gamma$는 닫힌 행렬군이 아니다.

**(6)의 증명.** 이 집합을 $\Delta$라 하자. $\det I_n = 1$이고 $\det(AB) = \det A \det B$, $\det(A^{-1}) = (\det A)^{-1}$이며([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3), (4)) 양의 유리수의 곱과 역수는 양의 유리수이므로 $\Delta$는 부분군이다. (4)의 증명의 $X$와 $\operatorname{diag}(r, 1, \dots, 1)$에서 $\det X = \sqrt{2}$는 유리수가 아니고 $\operatorname{diag}(r, 1, \dots, 1)$의 행렬식 $r$은 양의 유리수이므로, 같은 까닭으로 $\Delta$는 닫힌 행렬군이 아니다.

**(5)의 증명.** $h(t) = \operatorname{diag}(\exp(it), \exp(iat))$로 쓰자. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1), (2)에 의해 $h(t + s) = h(t)h(s)$이고 $h(0) = I_2$, $h(-t) = h(t)^{-1}$이므로 $H_a$는 $GL_2(\mathbb{C})$의 부분군이다.

(i) $a = p/q$이고 $p$는 정수, $q$는 자연수라 하자. $h(t + 2\pi q)$의 성분은 $\exp(it + 2\pi i q) = \exp(it)$와 $\exp(iat + 2\pi i p) = \exp(iat)$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)) $h(t + 2\pi q) = h(t)$이다. 실수 $t$에 대하여 $m = \lfloor t / (2\pi q) \rfloor$([[floor-function|바닥 함수]])로 두면 $0 \le t - 2\pi q m < 2\pi q$이고 $h(t) = h(t - 2\pi q m)$이다. 따라서 $H_a = \{h(t) : 0 \le t \le 2\pi q\}$이다. $h$의 성분 함수는 연속이므로([[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (4)) $h$는 연속이고, 닫힌 유계 구간은 [[heine-borel-on-reals|콤팩트]]이므로 $H_a$는 콤팩트 집합이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)). 노름의 (5)의 (ii)에 의해 $H_a$는 $M_{2 \times 2}(\mathbb{C})$에서 닫힌집합이고, 판정에 의해 닫힌 행렬군이다.

(ii) $a$가 무리수라 하자. 먼저 $h(t) = -I_2$라고 가정하자. $\exp(i\pi) = -1$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)의 (3′)에 의해 $t = (2k + 1)\pi$, $at = (2l + 1)\pi$인 정수 $k$, $l$이 있다. $2k + 1 \ne 0$이므로 $a = (2l + 1)/(2k + 1)$은 유리수가 되어 모순이다. 따라서 $-I_2 \notin H_a$이다.

이제 $\varepsilon > 0$이라 하자. $2\pi / N \le 1/2$이고 $4\pi / N < \varepsilon$인 자연수 $N$이 있다([[archimedean-property|아르키메데스 성질]]의 (1)). $k \in \{0, 1, \dots, N\}$에 대하여 $x_k = ak - \lfloor ak \rfloor$로 두면 $0 \le x_k < 1$이고 $\lfloor N x_k \rfloor \in \{0, 1, \dots, N - 1\}$이다. [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $\lfloor N x_k \rfloor = \lfloor N x_{k'} \rfloor$이고 $k < k'$인 $k$, $k'$이 있다. 이때 $|x_{k'} - x_k| < 1/N$이다. $k_0 = k' - k$, $m_0 = \lfloor ak' \rfloor - \lfloor ak \rfloor$, $\eta = ak_0 - m_0$으로 두면 $\eta = x_{k'} - x_k$이므로 $|\eta| < 1/N$이고, $k_0 \ge 1$이고 $a$가 무리수이므로 $\eta \ne 0$이다.

$s = (1 - a)/2$라 하고 $j = \lfloor s / \eta \rfloor$로 두자. $0 \le s/\eta - j < 1$이므로 $|s - j\eta| < |\eta| < 1/N$이다. $k_1 = jk_0$, $t = (2k_1 + 1)\pi$라 하자. $\exp(it) = -1$이고
$$
\begin{aligned}
at &= a\pi + 2\pi j(\eta + m_0) \\
&= \pi - 2\pi(s - j\eta) + 2\pi j m_0
\end{aligned}
$$
이므로 $\exp(iat) = -\exp(-2\pi i(s - j\eta))$이다. $|2\pi(s - j\eta)| < 2\pi / N \le 1/2$이므로 [[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (4)에 의해
$$
\begin{aligned}
&\lVert h(t) - (-I_2) \rVert_F \\
&= |\exp(iat) + 1| \\
&= |1 - \exp(-2\pi i(s - j\eta))| \\
&\le \frac{4\pi}{N} < \varepsilon
\end{aligned}
$$
이다. $B = h(t)$로 두면 된다. $-I_2 \in GL_2(\mathbb{C})$이므로 판정에 의해 $H_a$는 닫힌 행렬군이 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[하이젠베르크 군에서 곱의 순서]
$(a, b, c)$가 $(1, 0, 0)$인 원소를 $X$, $(0, 0, 1)$인 원소를 $Y$라 하면, (1)의 식에 의해 $XY$의 세 수는 $1, 1, 1$이고 $YX$의 세 수는 $1, 0, 1$입니다. 따라서 $\operatorname{Heis}$는 아벨군이 아닙니다. $b$ 자리의 $ac'$이 순서의 차이를 기록합니다.
:::

:::example[직선 위의 유클리드 군]
$n = 1$이면 (2)의 유클리드 군은 $v \in \mathbb{R}$에 대한 $\begin{pmatrix} 1 & v \\ 0 & 1 \end{pmatrix}$과 $\begin{pmatrix} -1 & v \\ 0 & 1 \end{pmatrix}$ 전체입니다. 실수 $x$를 $\begin{pmatrix} x \\ 1 \end{pmatrix}$로 적고 곱하면 앞의 것은 $x$를 $x + v$로, 뒤의 것은 $-x + v$로 보냅니다. 곧 직선의 평행이동과 뒤집기입니다. 수를 더하는 일을 행렬의 곱으로 적은 셈입니다.
:::

:::counterexample[기울기가 √2 인 군과 가까운 두 원소]
$a = \sqrt{2}$라 하고 (5)의 (ii)를 수로 보겠습니다. $t = 5\pi$이면 $\sqrt{2} \cdot 5 = 7.0710\cdots$로 홀수 $7$에 가깝고, $\exp(iat)$와 $-1$의 거리는 약 $0.223$입니다. $t = 29\pi$이면 $\sqrt{2} \cdot 29 = 41.0121\cdots$로 홀수 $41$에 더 가깝고 거리는 약 $0.038$입니다. 거리는 이렇게 얼마든지 줄지만 $0$이 되지는 않습니다.
:::

## 확인 질문

:::check[$a = 1/3$이면 $-I_2$는 $H_a$의 원소인가?]
그렇습니다. $t = 3\pi$이면 $\exp(it) = \exp(3\pi i) = -1$이고 $\exp(iat) = \exp(i\pi) = -1$입니다. $a = 1/2$이면 다릅니다. $t = (2k + 1)\pi$일 때 $at = k\pi + \pi/2$이므로 $\exp(iat)$는 $i$나 $-i$이고 $-1$이 될 수 없습니다. 그래도 $H_{1/2}$는 (5)의 (i)에 의해 닫혀 있습니다.
:::

:::check[(6)의 군은 $SL_n(\mathbb{R})$를 포함한다. $SL_n(\mathbb{R})$가 닫힌 행렬군이라는 것과 (6)은 어긋나지 않는가?]
어긋나지 않습니다. 닫힌 행렬군을 포함하는 부분군이 닫힌 행렬군일 까닭은 없습니다. (6)의 군은 행렬식이 $r$인 행렬의 집합을 양의 유리수 $r$마다 하나씩 모은 합집합이고, 닫힌집합을 무한히 많이 모은 합집합은 닫힌집합이 아닐 수 있습니다.
:::
