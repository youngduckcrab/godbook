---
title: 기본행렬이 보내는 상자와 부피
title_en: Images of Boxes under Elementary Matrices
aliases: [기본행렬과 부피, 밀기 사상과 부피, 행 더하기와 평행육면체, elementary matrices and volume]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "기본행렬 G 가 정하는 선형사상은 ℝⁿ 의 닫힌 상자 R 를 조르당 가측 집합으로 보내고, 그 부피는 |det G| vol(R) 이다. 행 맞바꾸기와 행의 상수배는 상자를 상자로 보내며, 행 더하기는 상자를 마지막 좌표가 일차함수 두 개 사이에 놓인 영역으로 보내므로 두 그래프 사이의 영역의 부피로 계산한다."
requires: [set, subset, function, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, finite-product-of-reals, real-function-space, matrix, matrix-vector-product, matrix-product, elementary-matrix, determinant, linear-map, linear-maps-form-a-vector-space, rn-identifications-and-concatenation, euclidean-metric-on-rn, continuity-of-maps-into-rn, closed-box-in-rn, riemann-integral-on-a-box, iterated-integrals-on-a-box, set-of-content-zero, jordan-measurable-set, region-between-two-graphs, image-of-content-zero-under-c1-map]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, Theorem 7.3.7 의 증명 가운데 Case 1–3, trench_real_analysis.tex:34882–34964; 같은 절의 Lemma 7.3.6 과 그 앞 문단, trench_real_analysis.tex:34648–34673; 7.3절 연습문제 7, trench_real_analysis.tex:36224–36236"
    checked: original
    note: "Trench 의 Theorem 7.3.7 증명은 V(L(R)) = |det(A)| V(R) 를 직사각형 R 와 기본행렬 E 에 대해 세 경우로 보인다. Case 1(행 맞바꾸기)은 L(R) 가 두 구간을 맞바꾼 곱이라 하고, Case 2(행의 상수배)는 한 구간이 |a| 배 길이의 구간으로 바뀐다고 하며, Case 3(행 더하기)은 L(R) = {a_i + ax_j ≤ x_i ≤ b_i + ax_j, 나머지 r 에서 a_r ≤ x_r ≤ b_r} 을 적고 x_i 를 먼저 적분하는 반복 적분으로 V(R) 를 얻는다(i = 1 인 경우만 식으로 쓴다). 이 항목의 (1)–(3)이 세 경우이고, (3)은 같은 집합을 i = n 에서 두 그래프 사이의 영역으로 계산하며, (4)는 i ≠ n 인 경우를 좌표 맞바꾸기로 i = n 에 옮긴다. Case 2 는 'multiplying the rth row of I by a' 라고 쓴 뒤 식에서는 번호 i 를 쓴다. 세 기본행렬의 행렬식 −1, a, 1 은 출처가 7.3절 연습문제 7 (a)로 미루고, 이 항목은 선형대수 2 의 행렬식 항목의 (5)를 인용한다. Lemma 7.3.6 은 가역행렬이 기본행렬의 곱이라는 진술이고, 그 앞 문단이 'The next lemma from linear algebra ... We omit the proof.' 라고 적는다. 이 사실은 이 항목이 아니라 다음 항목이 선형대수 강의의 번호로 쓴다. Trench 의 직사각형은 비퇴화이고, (1)–(5)는 퇴화 상자도 다룬다."
  - ref: lebl-basic-analysis-2
    loc: "10.7절 Change of variables, 첫 문단과 Proposition 10.7.1 과 그 증명 (p.134), 10.7.1 소절 Exercises, Exercise 10.7.1 (p.137); 8.2.3 소절 Determinants, 기본행렬의 세 가지 정의와 Proposition 8.2.11 (p.30–31)"
    checked: original
    note: "Lebl 의 Proposition 10.7.1 은 직사각형 R 와 선형사상 A 에 대해 A(R) 가 조르당 가측이고 V(A(R)) = |det(A)| V(R) 라는 진술이고, 증명은 'It is enough to prove for elementary matrices. The proof is left as an exercise.' 한 줄이며 Exercise 10.7.1 이 그 증명을 연습문제로 낸다. 이 항목은 그 '기본행렬의 경우'를 증명한다. Lebl 8.2.3 소절의 둘째 꼴 기본행렬은 Ee_j = e_j + λe_k 로 정의되어 (k, j) 성분이 λ 이므로 EM 은 M 의 j번째 행의 λ배를 k번째 행에 더한 행렬인데, 출처의 문장은 'λ times the kth row added to the jth row' 라고 적는다. 이 항목의 R_{k,j}(c) 는 선형대수 강의의 정의대로 j번째 행의 c배를 k번째 행에 더한다. 10.7절 첫 문단은 g(x) = Lx 이면 g([a, b]) 가 [La, Lb] 이거나 [Lb, La] 이고 길이가 |L|(b − a) 라고 적는다. (2)의 n = 1 인 경우가 이것이고, 예시 '$\\mathbb{R}^1$에서 음수배'는 L = −2 인 경우이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl 8.2.3 의 행 더하기 방향을 원문 정의로 대조, vol Δ_n = 1/n!, 평행사변형의 행렬식, 단위 원판 넓이 어림). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$, $x_k$, 닫힌 상자와 그것을 정하는 두 점, 변의 길이, 부피 $\operatorname{vol}$, 비퇴화, 퇴화, 이어 붙인 상자 $R \frown S$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, $te_1 \in \mathbb{R}^1$과 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. $n \times n$ 기본행렬 $P_{j,k}$, $D_k(c)$($c \ne 0$), $R_{k,j}(c)$는 [[elementary-matrix|기본행렬]]의 것이고, 행렬식 $\det$는 [[determinant|행렬식]]의 것이며, $n \times n$ 행렬 $G$에 대하여 $T_G : \mathbb{R}^n \to \mathbb{R}^n$은 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의, $x$에서의 값이 $Gx$인 선형사상이다. 좌표 맞바꾸기 $\tau_{j,k}$는 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (3)의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측과 집합의 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. $S \subseteq \mathbb{R}^n$의 상 $T_G(S) = \{Gx : x \in S\}$는 [[image-and-preimage|상과 역상]]의 것이다. 아래에서 $R$는 $a$와 $b$가 정하는 $\mathbb{R}^n$의 닫힌 상자이고, 퇴화여도 된다.

1. (행 맞바꾸기) $n \ge 2$이고 $j \ne k$인 $j, k \in \{1, \dots, n\}$에 대하여 $T_{P_{j,k}} = \tau_{j,k}$이다. 따라서 $T_{P_{j,k}}(R)$는 $\tau_{j,k}(a)$와 $\tau_{j,k}(b)$가 정하는 닫힌 상자이고 $\operatorname{vol}(T_{P_{j,k}}(R)) = \operatorname{vol}(R)$이다.
2. (행의 상수배) $k \in \{1, \dots, n\}$이고 $c$가 $0$이 아닌 실수이며 $G = D_k(c)$라 하자. $i \ne k$인 $i$에서 $a'_i = a_i$, $b'_i = b_i$로 두고, $0 < c$이면 $a'_k = c a_k$, $b'_k = c b_k$, $c < 0$이면 $a'_k = c b_k$, $b'_k = c a_k$로 둔다. 그러면 $T_G(R)$는 $a'$과 $b'$이 정하는 닫힌 상자이고, 그 $k$번째 변의 길이는 $|c|(b_k - a_k)$, 나머지 변의 길이는 $R$의 것과 같으며, $\operatorname{vol}(T_G(R)) = |c| \operatorname{vol}(R)$이다.
3. (행 더하기의 상) $n \ge 2$이고 $j \ne k$인 $j, k \in \{1, \dots, n\}$와 실수 $c$에 대하여 $G = R_{k,j}(c)$라 하자.
   - (i) $T_G(R)$는 $i \ne k$인 모든 $i$에서 $a_i \le y_i \le b_i$이고 $a_k + c y_j \le y_k \le b_k + c y_j$인 $y \in \mathbb{R}^n$ 전체의 집합이다.
   - (ii) $k = n$이고 $R$가 비퇴화라 하자. $R'$을 $i \in \{1, \dots, n - 1\}$에서의 값이 $a_i$인 점과 $b_i$인 점이 정하는 $\mathbb{R}^{n-1}$의 닫힌 상자라 하면 $R'$은 비퇴화이고 $R = R' \frown \{te_1 : a_n \le t \le b_n\}$이다. $x' \in R'$에서의 값이 $a_n + c x'_j$, $b_n + c x'_j$인 함수를 $g, h : R' \to \mathbb{R}$라 하면, $T_G(R)$는 [[region-between-two-graphs|두 그래프 사이의 영역]]에서 $m = n - 1$, $B = R'$과 이 $g$, $h$로 만든 영역 $W$이다.
   - (iii) $k = n$이면 $T_G(R)$는 조르당 가측이고 $\operatorname{vol}(T_G(R)) = \operatorname{vol}(R)$이다.
4. (좌표를 맞바꿔 마지막 행으로) $n \ge 2$이고 $j \ne k$, $k \ne n$이라 하자. $\{1, \dots, n\}$에서 자신으로의 함수 $\omega$를 $\omega(k) = n$, $\omega(n) = k$, 나머지 $i$에서 $\omega(i) = i$로 정하면 $\omega(j) \ne n$이고, 모든 실수 $c$에서
   $$
   T_{R_{k,j}(c)} = \tau_{k,n} \circ T_{R_{n,\omega(j)}(c)} \circ \tau_{k,n}
   $$
   이다. 따라서 $T_{R_{k,j}(c)}(R)$는 조르당 가측이고 $\operatorname{vol}(T_{R_{k,j}(c)}(R)) = \operatorname{vol}(R)$이다.
5. (모아서) $G$가 $n \times n$ 기본행렬이면 $T_G(R)$는 조르당 가측이고
   $$
   \operatorname{vol}(T_G(R)) = |\det G| \operatorname{vol}(R)
   $$
   이다. 여기서 $|\det G|$는 $P_{j,k}$이면 $1$, $D_k(c)$이면 $|c|$, $R_{k,j}(c)$이면 $1$이다.
:::

:::english
$n$ is a natural number. Closed boxes, the two points determining them, side lengths, volume $\operatorname{vol}$, nondegenerate and degenerate boxes and $R \frown S$ are as in the entry on closed boxes; $te_1$ and $x \frown y$ are as in the entry on identifications. The $n \times n$ elementary matrices $P_{j,k}$, $D_k(c)$ ($c \ne 0$), $R_{k,j}(c)$, the determinant $\det$, and the linear map $T_G$ whose value at $x$ is $Gx$ are as in the linear algebra entries. The coordinate swap $\tau_{j,k}$ is as in (3) of the entry on iterated integrals on a box. Sets of content zero, Jordan measurability and volume are as in the corresponding entries, and $T_G(S) = \{Gx : x \in S\}$. Below, $R$ is the closed box determined by $a$ and $b$; it may be degenerate.

1. (Row swaps) If $n \ge 2$ and $j \ne k$, then $T_{P_{j,k}} = \tau_{j,k}$. Hence $T_{P_{j,k}}(R)$ is the closed box determined by $\tau_{j,k}(a)$ and $\tau_{j,k}(b)$, and $\operatorname{vol}(T_{P_{j,k}}(R)) = \operatorname{vol}(R)$.
2. (Scaling a row) Let $c \ne 0$ and $G = D_k(c)$. Put $a'_i = a_i$, $b'_i = b_i$ for $i \ne k$; put $a'_k = ca_k$, $b'_k = cb_k$ if $c > 0$, and $a'_k = cb_k$, $b'_k = ca_k$ if $c < 0$. Then $T_G(R)$ is the closed box determined by $a'$ and $b'$; its $k$th side length is $|c|(b_k - a_k)$, the other side lengths are those of $R$, and $\operatorname{vol}(T_G(R)) = |c| \operatorname{vol}(R)$.
3. (Image under a row addition) Let $n \ge 2$, $j \ne k$, $c$ real and $G = R_{k,j}(c)$.
   - (i) $T_G(R)$ is the set of all $y \in \mathbb{R}^n$ with $a_i \le y_i \le b_i$ for every $i \ne k$ and $a_k + cy_j \le y_k \le b_k + cy_j$.
   - (ii) Let $k = n$ and let $R$ be nondegenerate. If $R'$ is the closed box in $\mathbb{R}^{n-1}$ determined by the points with values $a_i$ and $b_i$ at $i \in \{1, \dots, n-1\}$, then $R'$ is nondegenerate and $R = R' \frown \{te_1 : a_n \le t \le b_n\}$. With $g, h : R' \to \mathbb{R}$ given by $a_n + cx'_j$ and $b_n + cx'_j$, the set $T_G(R)$ is the region $W$ between the graphs of $g$ and $h$ over $B = R'$ ($m = n - 1$).
   - (iii) If $k = n$, then $T_G(R)$ is Jordan measurable and $\operatorname{vol}(T_G(R)) = \operatorname{vol}(R)$.
4. (Moving the row to the last place) Let $n \ge 2$, $j \ne k$ and $k \ne n$. Let $\omega$ swap $k$ and $n$ and fix the other indices. Then $\omega(j) \ne n$, and for every real $c$,
   $$
   T_{R_{k,j}(c)} = \tau_{k,n} \circ T_{R_{n,\omega(j)}(c)} \circ \tau_{k,n}.
   $$
   Hence $T_{R_{k,j}(c)}(R)$ is Jordan measurable and $\operatorname{vol}(T_{R_{k,j}(c)}(R)) = \operatorname{vol}(R)$.
5. (Summary) If $G$ is an $n \times n$ elementary matrix, then $T_G(R)$ is Jordan measurable and
   $$
   \operatorname{vol}(T_G(R)) = |\det G| \operatorname{vol}(R),
   $$
   where $|\det G|$ is $1$ for $P_{j,k}$, $|c|$ for $D_k(c)$ and $1$ for $R_{k,j}(c)$.
:::

## 직관

기본행렬은 세 가지 단순한 움직임입니다. 행 맞바꾸기는 두 좌표의 이름을 바꿀 뿐이라 상자가 상자로 가고 변의 길이들이 자리만 바꿉니다. 행의 상수배는 한 방향으로만 늘이거나 줄이므로 그 방향의 변만 $|c|$배가 되고, $c < 0$이면 그 방향이 뒤집혀 끝점의 순서가 바뀝니다.

행 더하기 $R_{n,j}(c)$는 $n$번째 좌표에 $j$번째 좌표의 $c$배를 더하는 밀기(shear)입니다. $c \ne 0$이고 상자가 비퇴화이면 상은 더 이상 상자가 아니고, 평면에서는 평행사변형이 됩니다($c = 0$이면 $R_{n,j}(0) = I_n$이라 상자가 그대로 남습니다). 그래도 $j$번째 좌표를 정해 놓고 보면 $n$번째 좌표가 놓이는 범위는 길이가 $b_n - a_n$인 구간이 $c y_j$만큼 미끄러진 것일 뿐입니다. 그래서 "아래 그래프와 위 그래프 사이"로 쓴 영역의 부피는 높이 $b_n - a_n$을 바닥 $R'$ 위에서 적분한 값이고, 이것은 원래 상자의 부피와 같습니다. 카발리에리의 원리라고 부르는 생각입니다.

$k \ne n$인 행 더하기는 좌표의 이름만 바꾸면 $k = n$인 경우가 되므로 따로 계산하지 않습니다. 이렇게 모은 결과 (5)에서 $|\det G|$는 세 경우 모두 "부피가 몇 배가 되는가"를 정확히 말합니다.

## 증명

:::idea
(1)과 (2)는 상을 좌표로 직접 적어 상자임을 보입니다. (3)은 상을 좌표로 적은 뒤 [[region-between-two-graphs|두 그래프 사이의 영역]]의 (1), (3)으로 부피를 계산하고, 퇴화 상자는 부피가 $0$인 집합의 상으로 처리합니다. (4)는 좌표 맞바꾸기가 조르당 가측성과 부피를 지킨다는 같은 항목의 (4)의 (i)로 (3)에 옮깁니다.
:::

:::hint
$R_{k,j}(c)$의 역행렬은 $R_{k,j}(-c)$이므로, $y$가 상에 드는지는 $y_k - c y_j$가 $[a_k, b_k]$에 드는지로 판정됩니다. $j \ne k$이므로 $y_j = x_j$라는 점이 쓰입니다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "기본 ($n$)"은 [[elementary-matrix]], "반복 ($n$)"은 [[iterated-integrals-on-a-box]], "영역 ($n$)"은 [[region-between-two-graphs]], "조르당 ($n$)"은 [[jordan-measurable-set]], "부피 0 ($n$)"은 [[set-of-content-zero]], "대응 ($n$)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응]], "곱 ($n$)"은 [[finite-product-of-reals]], "행렬식 ($n$)"은 [[determinant]], "좌표 연속 ($n$)"은 [[continuity-of-maps-into-rn]]의 번호이다. 기본행렬이 있으려면 [[elementary-matrix|기본행렬]]의 정의에 의해 $P_{j,k}$와 $R_{k,j}(c)$에서는 $j \ne k$인 두 번호가 있어야 하므로 $n \ge 2$이다(기본 (4)).

**1의 증명.** 기본 (1)에 의해 $P_{j,k}x$의 $p$번째 값은 $x_{\tau(p)}$이고, 여기의 $\tau$는 $j$와 $k$를 맞바꾸고 나머지를 고정하는 함수로 반복 (3)의 $\omega$와 같다. 따라서 모든 $x$에서 $T_{P_{j,k}}(x) = \tau_{j,k}(x)$이다. 나머지는 반복 (3)의 (ii)이다.

**2의 증명.** 기본 (1)에 의해 $Gx$의 $k$번째 값은 $c x_k$이고 나머지 값은 $x$의 것과 같다. $0 < c$이면 [[order-properties-of-reals|실수의 순서]]에 의해 $a_k \le x_k \le b_k$인 것은 정확히 $c a_k \le c x_k \le c b_k$일 때이고, $c < 0$이면 정확히 $c b_k \le c x_k \le c a_k$일 때이다. 어느 경우든 $a'_k \le b'_k$이다. $y$가 $a'$과 $b'$이 정하는 상자에 들면 $x$를 $k$번째 값이 $c^{-1} y_k$이고 나머지 값이 $y$의 것인 점으로 두면 $x \in R$이고 $Gx = y$이다. 거꾸로 $x \in R$이면 $Gx$는 그 상자에 든다. 따라서 $T_G(R)$는 $a'$과 $b'$이 정하는 닫힌 상자이다.

$k$번째 변의 길이는 $0 < c$이면 $c b_k - c a_k = c(b_k - a_k)$, $c < 0$이면 $c a_k - c b_k = -c(b_k - a_k)$이고, [[absolute-value|절댓값]]의 (1)에 의해 어느 경우든 $|c|(b_k - a_k)$이다. $i \ne k$에서 $u_i = 1$, $u_k = |c|$로 둔 길이 $n$인 열 $u$를 생각하면, $T_G(R)$의 $i$번째 변의 길이는 $(b_i - a_i) u_i$이다. 곱 (3)에 의해 $\operatorname{vol}(T_G(R))$는 $\operatorname{vol}(R)$와 $u_1 \cdots u_n$의 곱이고, 곱 (6)과 (4)에 의해 $u_1 \cdots u_n$은 모든 항이 $1$인 길이 $n - 1$인 열의 곱 $1$과 $|c|$의 곱, 곧 $|c|$이다.

**3의 증명.** (i) 기본 (1)에 의해 $Gx$의 $k$번째 값은 $x_k + c x_j$이고 나머지 값은 $x$의 것과 같다. $x \in R$이고 $y = Gx$이면 $i \ne k$에서 $y_i = x_i \in [a_i, b_i]$이고, $j \ne k$이므로 $y_j = x_j$이며 $y_k - c y_j = x_k$이므로 $a_k + c y_j \le y_k \le b_k + c y_j$이다. 거꾸로 $y$가 그 조건을 만족하면 $x = R_{k,j}(-c) y$로 두자. 기본 (1)에 의해 $i \ne k$에서 $x_i = y_i$이고 $x_k = y_k - c y_j$이므로 $x \in R$이다. 기본 (3)에 의해 $R_{k,j}(c) R_{k,j}(-c) = I_n$이므로 [[matrix-product|행렬의 곱]]의 (1)과 [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $Gx = y$이다.

(ii) $i \le n - 1$에서 $a_i < b_i$이므로 $R'$은 비퇴화이다. 상자 (7)의 (i)에 의해 $\{te_1 : a_n \le t \le b_n\}$은 $a_n e_1$과 $b_n e_1$이 정하는 닫힌 상자이고, 상자 (8)에 의해 $R' \frown \{te_1 : a_n \le t \le b_n\}$은 $a$의 처음 $n - 1$개 값과 $a_n e_1$을 이어 붙인 점과 $b$에 대한 같은 점이 정하는 상자이다. 대응 (4)의 (i)에 의해 그 두 점은 $a$와 $b$이므로 이 상자는 $R$이다. $j \le n - 1$이다. 좌표 연속 (4)의 (i), (2)와 (5)에 의해 $g$와 $h$는 연속이고, $a_n \le b_n$이므로 $R'$의 모든 점에서 $g \le h$이다. 대응 (4)의 (i)에 의해 $\mathbb{R}^n$의 모든 $y$는 정확히 하나의 $y' \in \mathbb{R}^{n-1}$과 실수 $t$로 $y = y' \frown te_1$이고, $i \le n - 1$에서 $y_i = y'_i$, $y_n = t$이다. 따라서 (i)의 조건은 $y' \in R'$이고 $g(y') \le t \le h(y')$인 것과 같으며, $T_G(R) = W$이다.

(iii) $R$가 퇴화이면 부피 0 (1)의 (iv)에 의해 $R$는 부피가 $0$이고, $T_G$는 선형사상이므로 [[image-of-content-zero-under-c1-map|연속미분가능한 사상과 부피가 0 인 집합]]의 (3)에 의해 $T_G(R)$는 부피가 $0$이다. 조르당 (3)에 의해 $T_G(R)$는 조르당 가측이고 부피가 $0$이며, 상자 (2)의 (ii)에 의해 $\operatorname{vol}(R) = 0$이다.

$R$가 비퇴화이면 (ii)와 영역 (1)에 의해 $T_G(R) = W$는 조르당 가측이고, 영역 (3)에 의해 $\operatorname{vol}(W) = \int_{R'} (h - g)$이다. $h - g$는 값이 $b_n - a_n$인 상수함수이므로 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (6)에 의해 이 적분은 $(b_n - a_n)\operatorname{vol}(R')$이다. 상자 (8)과 (7)의 (i)에 의해 $\operatorname{vol}(R) = \operatorname{vol}(R')(b_n - a_n)$이므로 $\operatorname{vol}(T_G(R)) = \operatorname{vol}(R)$이다.

**4의 증명.** $j \ne k$이므로 $\omega(j) \ne \omega(k) = n$이다. $\tau = \tau_{k,n}$, $G' = R_{n,\omega(j)}(c)$로 두고 $x \in \mathbb{R}^n$이라 하자. 반복 (3)에 의해 $\tau(x)$의 $i$번째 값은 $x_{\omega(i)}$이다. $z = G'\tau(x)$로 두면 기본 (1)에 의해 $i \ne n$에서 $z_i = x_{\omega(i)}$이고 $z_n = x_{\omega(n)} + c\, x_{\omega(\omega(j))} = x_k + c x_j$이다($\omega \circ \omega$는 항등함수). 이제 $\tau(z)$의 $i$번째 값은 $z_{\omega(i)}$이다. $i = k$이면 이것은 $z_n = x_k + c x_j$이고, $i \ne k$이면 $\omega(i) \ne n$이므로 $z_{\omega(i)} = x_{\omega(\omega(i))} = x_i$이다. 기본 (1)에 의해 이것은 $R_{k,j}(c) x$의 값과 같으므로 등식이 성립한다.

따라서 $T_{R_{k,j}(c)}(R) = \tau(T_{G'}(\tau(R)))$이다. 반복 (3)의 (ii)에 의해 $\tau(R)$는 닫힌 상자이고 $\operatorname{vol}(\tau(R)) = \operatorname{vol}(R)$이다. (3)의 (iii)에 의해 $Y = T_{G'}(\tau(R))$는 조르당 가측이고 $\operatorname{vol}(Y) = \operatorname{vol}(\tau(R))$이다. 영역 (4)의 (i)에 의해 $\tau(Y)$는 조르당 가측이고 $\operatorname{vol}(\tau(Y)) = \operatorname{vol}(Y)$이다.

**5의 증명.** 행렬식 (5)에 의해 $\det P_{j,k} = -1$, $\det D_k(c) = c$, $\det R_{k,j}(c) = 1$이고, 절댓값 (3), (1)에 의해 $|\det G|$는 차례로 $1$, $|c|$, $1$이다. $G = P_{j,k}$이면 (1)과 조르당 (4)에서, $G = D_k(c)$이면 (2)와 조르당 (4)에서, $G = R_{n,j}(c)$이면 (3)의 (iii)에서, $G = R_{k,j}(c)$이고 $k \ne n$이면 (4)에서 결론이 나온다.
:::

## 예시와 반례

:::example[$\mathbb{R}^1$에서 음수배]
$n = 1$이면 기본행렬은 $D_1(c)$뿐입니다([[elementary-matrix|기본행렬]]의 (4)). $c = -2$이고 $R$가 $1e_1$과 $3e_1$이 정하는 상자, 곧 $\{te_1 : 1 \le t \le 3\}$이면 (2)의 $c < 0$인 경우에 의해 $T_{D_1(-2)}(R)$는 $-6e_1$과 $-2e_1$이 정하는 상자 $\{te_1 : -6 \le t \le -2\}$입니다. 끝점 $1$, $3$이 $-2$, $-6$으로 가며 순서가 뒤집혔고, 길이는 $4 = |-2| \cdot 2$입니다. $\det D_1(-2) = -2$는 음수이지만 부피의 배율은 그 절댓값입니다.
:::

:::counterexample[$R_{2,1}(1)$이 보낸 정사각형은 상자가 아니다]
$n = 2$, $G = R_{2,1}(1)$이고 $R$가 $(0, 0)$과 $(1, 1)$이 정하는 상자라 합시다. (3)의 (i)에 의해 $T_G(R)$는 $0 \le y_1 \le 1$이고 $y_1 \le y_2 \le y_1 + 1$인 $y$ 전체, 곧 꼭짓점이 $(0, 0)$, $(1, 1)$, $(1, 2)$, $(0, 1)$인 평행사변형입니다. 이것이 $p$와 $q$가 정하는 닫힌 상자라면 $(0, 0)$과 $(1, 2)$가 그 상자에 드므로 $p_1 \le 0$, $p_2 \le 0$, $1 \le q_1$, $2 \le q_2$이고, 그러면 $(0, 2)$도 그 상자에 듭니다. 그런데 $(0, 2)$는 $y_2 \le y_1 + 1$을 어기므로 $T_G(R)$에 들지 않습니다. 그래서 (3)은 상이 상자라고 말하지 않고, 부피를 두 그래프 사이의 영역으로 계산합니다. 그 부피는 (3)의 (iii)에 의해 $1$입니다.
:::

## 확인 질문

:::check[(2)에서 $c = 0$을 허락하지 않는 것은 부피 공식이 깨지기 때문인가?]
아닙니다. $c = 0$이면 $D_k(0)$은 [[elementary-matrix|기본행렬]]의 정의에 들지 않을 뿐입니다. $k$번째 값을 $0$으로 바꾸는 선형사상은 $R$를 $k$번째 끝점이 모두 $0$인 퇴화 상자로 보내므로, 상은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (2)의 (ii)에 의해 부피가 $0$이고 식 "$|0| \operatorname{vol}(R)$"과 맞습니다. 다만 이 사상은 가역이 아니어서 기본행렬의 곱으로 쓸 수 없습니다.
:::

:::check[$n = 3$에서 $R_{1,3}(c)$의 상의 부피를 (4)로 구할 때 쓰는 $G'$은 무엇인가?]
$k = 1$, $j = 3$이므로 $\omega$는 $1$과 $3$을 맞바꾸고 $\omega(j) = \omega(3) = 1$입니다. 따라서 $G' = R_{3,1}(c)$이고 $T_{R_{1,3}(c)} = \tau_{1,3} \circ T_{R_{3,1}(c)} \circ \tau_{1,3}$입니다. 첫째 좌표에 셋째 좌표의 $c$배를 더하는 것은, 두 좌표의 이름을 바꾸고 셋째 좌표에 첫째 좌표의 $c$배를 더한 뒤 이름을 되돌리는 것과 같습니다.
:::
