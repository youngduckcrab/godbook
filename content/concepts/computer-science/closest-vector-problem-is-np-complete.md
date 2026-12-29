---
title: 가장 가까운 벡터 문제는 NP 완전이다
title_en: The Closest Vector Problem Is NP-Complete
aliases: [CVP 의 NP 완전성, 가장 가까운 벡터 문제의 난해성, NP-completeness of CVP, van Emde Boas theorem]
kind: theorem
field: computer-science
msc: ["68Q17", "11H06"]
level: undergrad
summary: "정수행렬로 준 격자에 주어진 점에서 정해진 거리 안에 있는 원소가 있는지 묻는 문제는 NP 완전이다. 부분집합의 합 문제에서 환원하고, 증명서의 크기는 크라메르 공식과 하다마르 부등식으로 어림한다."
proof: full
requires: [shortest-and-closest-vector-problems, subset-sum-problem, class-np, polynomial-time-reduction, np-complete-language, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-binary-arithmetic, determinant-of-triangular-matrix, gram-schmidt-of-a-lattice-basis, triangle-inequality-for-norm, cramers-rule, integer-matrix-inverse, determinant-of-product]
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "lec07, NP-Hardness of the Closest Vector Problem 절, lec07 - (non-)NP-Hardness of SVP, CVP.tex:42–105"
    checked: original
    note: "출처의 환원은 행의 수가 열의 수보다 하나 많은 행렬을 쓴다. 이 항목은 정사각행렬만 다루므로 첫 좌표만 0 이 아닌 열을 하나 더하고, 그 열이 답을 바꾸지 않게 성분을 크게 잡았다. NP 에 속한다는 부분에서 출처는 증명서의 자릿수를 각주에서 짧게 설명한다. 출처의 증명서는 격자의 원소이고, 이 항목의 증명서는 그 원소의 계수의 벡터에 행렬식이 0 이 아님을 보이는 정수행렬을 더한 것이다."
  - ref: afp-lattices
    loc: "CVP_p.thy:34–53(문제와 환원), 371–373(환원의 옳음), CVP_vec.thy:29–41(최댓값 노름에서의 환원)"
    checked: original
    note: "부분집합의 합 문제에서 가장 가까운 벡터 문제로 가는 환원의 옳음을 이사벨로 증명한 것이다. CVP_p.thy 의 행렬은 위의 출처의 것과 같은 모양이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
언어 $\mathrm{CVP}$, $\mathrm{SVP}$와 부호 $\langle B, t, d \rangle$, $\operatorname{ints}$, $\mathfrak{L}(B)$는 [[shortest-and-closest-vector-problems|가장 짧은 벡터 문제와 가장 가까운 벡터 문제]]의 것이고, 수의 목록의 부호 $\operatorname{nums}$와 언어 $\mathrm{SUBSETSUM}$은 [[subset-sum-problem|부분집합의 합 문제]]의 것이다. 수는 $0$ 이상인 정수이다. $\mathsf{NP}$는 [[class-np|증명서와 NP]], 다항 시간에 환원한다는 것은 [[polynomial-time-reduction|다항 시간 환원]], NP 완전은 [[np-complete-language|NP 완전 언어]]의 것이다. 언어는 모두 $\{0, 1, \#\}$ 위의 언어이다.

**부분집합의 합이 정하는 행렬.** 수 $r \ge 0$, $s$, $a_1, \dots, a_r$에 대하여 $K = a_1 + \cdots + a_r + s + 1$로 두고, $(r + 1) \times (r + 1)$ 행렬 $B$와 $t \in \mathbb{Z}^{r+1}$을
$$
\begin{aligned}
B &= \begin{pmatrix}
K & a_1 & \cdots & a_r \\
0 & 2 & \cdots & 0 \\
\vdots & \vdots & \ddots & \vdots \\
0 & 0 & \cdots & 2
\end{pmatrix}, \\
t &= (s, 1, \dots, 1)
\end{aligned}
$$
로 정한다. $r = 0$이면 $B = (s + 1)$이고 $t = (s)$이다.

다음이 성립한다.

1. (환원) 위의 $B$, $t$에 대하여 $\det B = 2^rK \ne 0$이고, $\sum_{i \in I} a_i = s$인 $I \subseteq \{1, \dots, r\}$가 있는 것은 정확히 $\langle B, t, r \rangle \in \mathrm{CVP}$일 때이다. $y = \operatorname{nums}(s, a_1, \dots, a_r)$이면 이 $\langle B, t, r \rangle$이고, 다른 $y \in \{0, 1, \#\}^*$에서는 $1 \times 1$ 행렬 $(2)$에 대한 $\langle (2), (1), 0 \rangle$인 함수는 $\mathrm{SUBSETSUM}$을 $\mathrm{CVP}$로 다항 시간에 환원한다.
2. (작은 증명서) $N$이 자연수, $B$가 $\det B \ne 0$인 $N \times N$ 정수행렬, $t \in \mathbb{Z}^N$, $d$가 수이고 $L$이 단어 $\langle B, t, d \rangle$의 길이라 하자.
   - (i) $z \in \mathbb{Z}^N$이고 $\lVert Bz - t \rVert^2 \le d$이면 $z$의 모든 성분의 절댓값은 $2^{2L^2}$ 이하이다.
   - (ii) $BC = mI_N$이고 $m \ne 0$이며, $C$의 모든 성분과 $m$의 절댓값이 $2^{2L^2}$ 이하인 $N \times N$ 정수행렬 $C$와 정수 $m$이 있다.
3. (NP 에 속한다) $\mathrm{CVP} \in \mathsf{NP}$이고 $\mathrm{SVP} \in \mathsf{NP}$이다.
4. (NP 완전) $\mathrm{CVP}$는 NP 완전이다. 따라서 $\mathrm{CVP} \in \mathsf{P}$인 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이다.
:::

:::english
The languages $\mathrm{CVP}$, $\mathrm{SVP}$, the codes $\langle B, t, d \rangle$ and $\operatorname{ints}$, and $\mathfrak{L}(B)$ are as in the entry on the shortest and closest vector problems; the code $\operatorname{nums}$ of a list of numbers and the language $\mathrm{SUBSETSUM}$ are as in the entry on the subset sum problem. A number is an integer $\ge 0$. $\mathsf{NP}$, polynomial-time reductions and NP-completeness are as in the corresponding entries. All languages are over $\{0, 1, \#\}$.

**The matrix attached to a subset sum instance.** For numbers $r \ge 0$, $s$, $a_1, \dots, a_r$ put $K = a_1 + \cdots + a_r + s + 1$, and define an $(r + 1) \times (r + 1)$ matrix $B$ and $t \in \mathbb{Z}^{r+1}$ by
$$
\begin{aligned}
B &= \begin{pmatrix}
K & a_1 & \cdots & a_r \\
0 & 2 & \cdots & 0 \\
\vdots & \vdots & \ddots & \vdots \\
0 & 0 & \cdots & 2
\end{pmatrix}, \\
t &= (s, 1, \dots, 1).
\end{aligned}
$$
If $r = 0$, then $B = (s + 1)$ and $t = (s)$.

The following hold.

1. (Reduction) For these $B$ and $t$, $\det B = 2^rK \ne 0$, and there is $I \subseteq \{1, \dots, r\}$ with $\sum_{i \in I} a_i = s$ if and only if $\langle B, t, r \rangle \in \mathrm{CVP}$. The function whose value is this $\langle B, t, r \rangle$ if $y = \operatorname{nums}(s, a_1, \dots, a_r)$, and $\langle (2), (1), 0 \rangle$ with the $1 \times 1$ matrix $(2)$ for all other $y \in \{0, 1, \#\}^*$, reduces $\mathrm{SUBSETSUM}$ to $\mathrm{CVP}$ in polynomial time.
2. (Small certificates) Let $N$ be a natural number, $B$ an $N \times N$ integer matrix with $\det B \ne 0$, $t \in \mathbb{Z}^N$, $d$ a number, and $L$ the length of the word $\langle B, t, d \rangle$.
   - (i) If $z \in \mathbb{Z}^N$ and $\lVert Bz - t \rVert^2 \le d$, then all entries of $z$ have absolute value at most $2^{2L^2}$.
   - (ii) There are an $N \times N$ integer matrix $C$ and an integer $m \ne 0$ with $BC = mI_N$ such that $m$ and all entries of $C$ have absolute value at most $2^{2L^2}$.
3. (Membership in NP) $\mathrm{CVP} \in \mathsf{NP}$ and $\mathrm{SVP} \in \mathsf{NP}$.
4. (NP-completeness) $\mathrm{CVP}$ is NP-complete. Hence $\mathrm{CVP} \in \mathsf{P}$ if and only if $\mathsf{P} = \mathsf{NP}$.
:::

## 직관

부분집합의 합 문제는 "넣는다, 넣지 않는다"를 고르는 문제이고, 격자의 문제는 정수 계수를 고르는 문제입니다. 정수 $x$가 $0$ 또는 $1$이라는 것을 거리로 말하려면 $2x$와 $1$의 차를 보면 됩니다. 차는 언제나 홀수이므로 절댓값이 $1$ 이상이고, 딱 $1$인 것은 $x$가 $0$이나 $1$일 때뿐입니다. 좌표 $r$개에서 이미 거리의 제곱을 $r$만큼 쓰므로, 한도를 $r$로 두면 첫 좌표에는 남는 것이 없습니다. 그래서 $a_1x_1 + \cdots + a_rx_r$이 $s$와 정확히 같아야 합니다.

첫 열 $(K, 0, \dots, 0)$은 행렬을 정사각행렬로 만들려고 넣은 것입니다. $K$가 충분히 커서, 이것을 한 번이라도 쓰면 첫 좌표를 맞출 수 없습니다.

$\mathsf{NP}$에 속한다는 쪽은 답을 보여 주면 확인하기 쉽다는 말입니다. 조심할 것은 답을 적는 데 드는 글자 수입니다. 계수 $z$가 엄청나게 큰 수이면 증명서가 너무 길어집니다. (2)는 $z$가 연립방정식의 해이므로 크라메르 공식으로 크기를 어림할 수 있다고 말합니다. 입력이 올바르다는 것, 곧 $\det B \ne 0$도 확인해야 하는데, 이것은 역행렬에 정수를 곱한 $C$를 함께 받아 곱셈으로 확인합니다.

가장 짧은 벡터 문제도 같은 방법으로 $\mathsf{NP}$에 속합니다. 그러나 이 환원은 그 문제에 쓸 수 없습니다. $t$를 줄 자리가 없기 때문입니다.

## 증명

:::idea
환원에서는 홀짝으로 계수를 $0$과 $1$에 묶습니다. 증명서의 크기는 행렬식이 $0$이 아닌 정수라는 것과 하다마르 부등식으로 어림합니다.
:::

:::hint
$2x_1 - 1, \dots, 2x_r - 1$의 제곱의 합은 얼마 이상입니까? 거리의 제곱이 $r$ 이하이면 첫 좌표의 차에는 무엇이 남습니까?
:::

:::hint
(2)에서는 $v = Bz$로 두고 $z$를 이 연립방정식의 해로 보십시오. $|\det B|$는 얼마 이상입니까?
:::

:::proof
[[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 번호는 "BA", 가장 짧은 벡터 문제와 가장 가까운 벡터 문제의 번호는 "격자문제"를 붙여 인용한다. 합성, 경우 나누기, 논리 연산과 대입(CL (1)–(4))은 다시 적지 않고 쓴다.

**1의 증명.** $B$는 위삼각행렬이므로 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (3)에 의해 $\det B = 2^rK$이고, $K \ge 1$이므로 $0$이 아니다. $z = (y, x_1, \dots, x_r) \in \mathbb{Z}^{r+1}$이고 $g = Ky + a_1x_1 + \cdots + a_rx_r - s$이면
$$
\begin{aligned}
\lVert Bz - t \rVert^2 = g^2 &+ (2x_1 - 1)^2 + \cdots \\
&+ (2x_r - 1)^2
\end{aligned}
$$
이다.

$\sum_{i \in I} a_i = s$이면 $y = 0$으로 두고 $i \in I$이면 $x_i = 1$, 아니면 $x_i = 0$으로 둔다. $g = 0$이고 나머지 제곱은 모두 $1$이므로 $\lVert Bz - t \rVert^2 = r$이다.

거꾸로 $\lVert Bz - t \rVert^2 \le r$인 $z$가 있다고 하자. $2x_i - 1$은 홀수이므로 그 제곱은 $1$ 이상이다. 따라서 모든 $i$에서 $(2x_i - 1)^2 = 1$이고 $g = 0$이다. 앞의 것에서 $x_i \in \{0, 1\}$이다. 그러면 $a_1x_1 + \cdots + a_rx_r - s$는 $-s$ 이상 $a_1 + \cdots + a_r$ 이하이므로 절댓값이 $K$보다 작고, 이것이 $-Ky$이므로 $y = 0$이다. $I = \{i : x_i = 1\}$로 두면 $\sum_{i \in I} a_i = s$이다.

함수가 $\mathsf{FP}$의 원소임을 보인다. $y$가 항이 하나 이상인 부호인지는 부분집합의 합 문제의 (1)의 (i)과 LO (1)의 (ii)로 판정하고, $1^r$, $\operatorname{bin}(s)$, $\operatorname{bin}(a_i)$는 LO (1)의 (ii), (iii)과 BF (2)로 얻는다. $\operatorname{bin}(r)$은 BA (3), $\operatorname{bin}(K)$는 BA (2)와 BA (4)로 얻는다. $\langle B, t, r \rangle$에서 $B$의 $(i, j)$ 성분의 두 항은 $i$, $j$와 $1$, $r + 1$을 견주어 $\operatorname{bin}(K)$, $\operatorname{bin}(a_{j-1})$, $\operatorname{bin}(2)$, $\varepsilon$ 가운데 하나로 정한 단어와 $\varepsilon$이다. 그러므로 LO (2)의 (ii)로 $B$의 부분을, LO (2)의 (i)로 $t$의 부분을 만들어 이어 붙이면 된다. $y$가 항이 하나 이상인 부호가 아니면 $y \notin \mathrm{SUBSETSUM}$이고, 정수 $x$에서 $2x$와 $1$의 차는 $0$이 아니므로 $\langle (2), (1), 0 \rangle \notin \mathrm{CVP}$이다.

**2의 증명.** 격자문제 (1)의 (i)에 의해 $\langle B, t, d \rangle$은 항이 $1 + 2N + 2N^2$개인 목록이므로 $N \le L$이다. 이 단어에 이진 표기로 적힌 수는 모두 길이가 $L$ 이하이므로 BA (1)의 (iii)에 의해 $2^L$보다 작다. 곧 $B$와 $t$의 모든 성분의 절댓값과 $d$가 $2^L$보다 작다. $1 + \sqrt{N} \le 1 + L \le 2^L$이므로 $B$의 열의 노름은
$$
\sqrt{N}\,2^L \le 2^{2L}
$$
이하이다. $\lVert t \rVert \le \sqrt{N}\,2^L$이고 $\sqrt{d} \le 2^L$이므로 $\sqrt{d} + \lVert t \rVert \le (1 + \sqrt{N})2^L \le 2^{2L}$이다.

$v \in \mathbb{Z}^N$이고 $\lVert v \rVert \le 2^{2L}$이라 하자. $B$의 $k$번째 열을 $v$로 바꾼 행렬을 $B_k(v)$라 하면, [[gram-schmidt-of-a-lattice-basis|격자 기저의 그람–슈미트 열]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
|\det B_k(v)| &\le (2^{2L})^N \\
&\le 2^{2L^2}
\end{aligned}
$$
이다.

(i) $v = Bz$로 두면 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)에 의해 $\lVert v \rVert \le \lVert v - t \rVert + \lVert t \rVert \le \sqrt{d} + \lVert t \rVert \le 2^{2L}$이다. [[cramers-rule|크라메르 공식]]의 (1)에 의해 $z_k\det B = \det B_k(v)$이다. $\det B$는 [[integer-matrix-inverse|정수 성분 행렬의 역행렬]]의 (1)에 의해 정수이고 $0$이 아니므로 $|\det B| \ge 1$이고, 따라서 $|z_k| \le |\det B_k(v)| \le 2^{2L^2}$이다.

(ii) $m = \det B$로 두고, $(k, j)$ 성분이 $\det B_k(e_j)$인 행렬을 $C$라 하자. 정수 성분 행렬의 역행렬의 (1)에 의해 모두 정수이다. $\det B \ne 0$이므로 크라메르 공식의 (2)에 의해 $C$의 $j$번째 열을 $m$으로 나눈 것이 $Bu = e_j$의 해이고, 따라서 $BC = mI_N$이다. $\lVert e_j \rVert = 1 \le 2^{2L}$이므로 $C$의 성분의 절댓값은 $2^{2L^2}$ 이하이다. 하다마르 부등식을 $B$에 바로 쓰면 $|m| \le 2^{2L^2}$이다.

**3의 증명.** $\{0, 1, \#\}^* \times \{0, 1, \#\}^*$의 관계 $R(y, w)$를, 어떤 $N \ge 1$, $N \times N$ 정수행렬 $B$, $C$와 $t, z \in \mathbb{Z}^N$, 수 $d$, 정수 $m$에 대하여 다음이 모두 성립하는 것으로 정한다.

- (가) $y = \langle B, t, d \rangle$이고, $w$는 $z_1, \dots, z_N$ 뒤에 $C$의 성분을 첫 행부터 차례로 늘어놓고 끝에 $m$을 둔 $N + N^2 + 1$개의 정수의 부호 $\operatorname{ints}$이다.
- (나) $m \ne 0$이고 $BC = mI_N$이다.
- (다) $\lVert Bz - t \rVert^2 \le d$이다.

$R \in \mathsf{P}$임을 보인다. $y$가 부호인지 판정하고 $1^N$을 얻는 것은 격자문제 (1)의 (ii)이다. $w$가 $\operatorname{ints}$의 부호이고 항이 $2(N + N^2 + 1)$개인지도 격자문제 (1)의 (ii)의 증명과 같은 방법, 곧 부분집합의 합 문제의 (1)의 (i)과 LO (1)의 (ii), (iii), LO (4)의 (i)로 판정한다. 그러면 $B$, $t$, $z$, $C$의 성분과 $m$의 $+$ 부분과 $-$ 부분은 $y$나 $w$의 항이고, 그 번호는 $N$과 성분의 번호에서 BF (2)로 얻으므로, 성분의 번호를 $1$의 줄로 받아 그 이진 표기를 주는 함수는 $\mathsf{FP}$의 원소이다.

정수를 수 두 개의 차로 다룬다. $1 \le i \le N$일 때 $z_j = z_j^{+} - z_j^{-}$, $b_{i,j} = b_{i,j}^{+} - b_{i,j}^{-}$이므로 $b_{i,1}z_1 + \cdots + b_{i,N}z_N = P_i - Q_i$이다. 여기서
- $P_i$는 $1 \le j \le N$에 대한 $b_{i,j}^{+}z_j^{+} + b_{i,j}^{-}z_j^{-}$의 합,
- $Q_i$는 $1 \le j \le N$에 대한 $b_{i,j}^{+}z_j^{-} + b_{i,j}^{-}z_j^{+}$의 합

이다. 항의 목록은 LO (2)의 (iv)와 BA (2)로, 합은 BA (4)로 얻으므로 $\operatorname{bin}(P_i)$와 $\operatorname{bin}(Q_i)$는 $1^i$, $y$, $w$의 $\mathsf{FP}$ 함수이다. $p = P_i + t_i^{-}$, $q = Q_i + t_i^{+}$으로 두면 $Bz - t$의 $i$번째 성분은 $p - q$이고 그 제곱은 $(p \mathbin{\dot{-}} q)^2 + (q \mathbin{\dot{-}} p)^2$이다. 여기서 $p \mathbin{\dot{-}} q$는 $p \ge q$이면 $p - q$, 아니면 $0$이다. 이것을 $1 \le i \le N$에서 더해 $d$와 견주는 것은 LO (2)의 (iv), BA (2), BA (4)이므로 (다)는 다항 시간 관계이다. 같은 방법으로 $BC$의 $(i, j)$ 성분을 두 수의 차 $P_{i,j} - Q_{i,j}$로 쓰면, (나)의 뒷부분은 모든 $i$, $j$에서, $i = j$이면 $P_{i,j} + m^{-} = Q_{i,j} + m^{+}$, $i \ne j$이면 $P_{i,j} = Q_{i,j}$라는 것이다. BA (2)와 LO (4)의 (i)을 두 번 써서 판정한다. $m \ne 0$은 $w$의 마지막 두 항이 모두 $\varepsilon$은 아니라는 것이다. 이로써 $R \in \mathsf{P}$이다.

$R(y, w)$이면 [[determinant-of-product|곱의 행렬식]]의 (1), (4)에 의해 $\det B\det C = m^N \ne 0$이므로 $\det B \ne 0$이고, (다)에 의해 $y \in \mathrm{CVP}$이다. 거꾸로 $y = \langle B, t, d \rangle \in \mathrm{CVP}$이고 $L = |y|$이면, $\lVert Bz - t \rVert^2 \le d$인 $z \in \mathbb{Z}^N$과 (2)의 (ii)의 $C$, $m$으로 만든 $w$에서 $R(y, w)$이다. (2)에 의해 $w$에 적힌 정수의 절댓값은 $2^{2L^2}$ 이하이므로 이진 표기의 길이는 $2L^2 + 1$ 이하이고, 정수 하나에 글자를 $2L^2 + 3$개 이하 쓴다. $N \le L$이고 $L \ge 1$이므로
$$
\begin{aligned}
|w| &\le (L^2 + L + 1)(2L^2 + 3) \\
&\le 15L^4
\end{aligned}
$$
이다. 따라서 증명서와 NP 의 (3)을 $s = 1$로 쓰면 $\mathrm{CVP} \in \mathsf{NP}$이다.

$\mathrm{SVP}$에서는 $R$에 "$t = 0$이고 $z \ne 0$이다"를 더한 관계를 쓴다. 두 조건은 해당하는 항이 모두 $\varepsilon$이라는 것과 $\varepsilon$이 아닌 것이 있다는 것이므로 다항 시간에 판정된다. $\det B \ne 0$이면 $z \ne 0$인 것은 $Bz \ne 0$인 것과 같다. 증명서의 길이의 어림은 그대로이다.

**4의 증명.** 부분집합의 합 문제의 (5)의 (iii)에 의해 $\mathrm{SUBSETSUM}$은 NP 완전이다. (1), (3)과 NP 완전 언어의 (2)의 (i)에 의해 $\mathrm{CVP}$는 NP 완전이다. 뒤의 문장은 같은 항목의 (3)의 (ii)이다.
:::

## 예시와 반례

:::example[$3$, $5$, $6$에서 합이 $8$인 부분집합]
$r = 3$, $s = 8$이므로 $K = 14 + 8 + 1 = 23$이고, $B$의 열은 $(23, 0, 0, 0)$, $(3, 2, 0, 0)$, $(5, 0, 2, 0)$, $(6, 0, 0, 2)$이며 $t = (8, 1, 1, 1)$, 거리의 제곱의 한도는 $3$입니다. $3 + 5 = 8$에 맞추어 $z = (0, 1, 1, 0)$으로 두면 $Bz = (8, 2, 2, 0)$이고 $Bz - t = (0, 1, 1, -1)$입니다. 거리의 제곱은 꼭 $3$입니다.
:::

:::counterexample[첫 열의 $K$를 $1$로 바꾼 경우: $r = 1$, $a_1 = 2$, $s = 1$]
$\{2\}$의 부분집합의 합은 $0$과 $2$뿐이므로 $1$이 되지 않습니다. 그런데 $K$ 대신 $1$을 써서 열을 $(1, 0)$, $(2, 2)$로 하면 $z = (1, 0)$에서 $Bz = (1, 0)$이고, $t = (1, 1)$과의 거리의 제곱이 $1 = r$입니다. 첫 열이 모자라는 합을 채워 버린 것입니다. 원래의 $K = 4$에서는 이런 일이 없습니다.
:::

## 확인 질문

:::check[$s$가 $a_1 + \cdots + a_r$보다 크면 (1)의 두 쪽은 어떻게 되는가?]
합이 $s$인 부분집합이 없고, 동치에 의해 $\langle B, t, r \rangle$도 $\mathrm{CVP}$에 속하지 않습니다. 증명은 $s$의 크기에 대한 가정을 쓰지 않았습니다. $K$에 $s$를 더해 두었기 때문입니다.
:::

:::check[$\mathrm{CVP}$가 NP 완전이라는 것은 $2^{N/2}$배 어림해를 찾는 일도 어렵다는 뜻인가?]
아닙니다. 이 정리는 거리를 정확히 견주는 문제에 관한 것입니다. LLL 축소 기저와 가까운 평면 알고리즘은 $2^{N/2}$배 어림해를 주지만, 그것으로 거리의 제곱이 $d$ 이하인지를 언제나 정할 수 있는 것은 아닙니다.
:::
