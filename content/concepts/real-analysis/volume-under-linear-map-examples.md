---
title: 선형사상과 부피의 예
title_en: Examples of Volume under Linear Maps
aliases: [평행사변형의 넓이, 타원판의 넓이, 단체의 부피, 가역이 아닌 행렬과 넓이, volume of a simplex]
kind: proposition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "선형사상이 바꾸는 부피로 평행사변형의 넓이(행렬식의 절댓값), 가역이 아닌 행렬이 정사각형을 넓이가 0 인 선분으로 보내는 것, 타원판의 넓이가 원판의 넓이의 |ad| 배라는 것을 보이고, 좌표가 0 이상이고 합이 1 이하인 점 전체인 ℝⁿ 의 단체의 부피가 1/n! 임을 두 그래프 사이의 영역과 푸비니 정리로 구한다."
requires: [set, subset, function, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, factorial, real-function-space, finite-sum-of-vectors, standard-inner-product, matrix, matrix-vector-product, matrix-product, matrix-of-a-linear-map, elementary-matrix, determinant, determinant-of-product, geometric-at-most-algebraic, linear-map, rn-identifications-and-concatenation, euclidean-metric-on-rn, continuity-in-metric-spaces, continuity-of-maps-into-rn, open-ball, power-function-is-continuous, riemann-integral, oriented-integral, linearity-of-the-integral, antiderivative-and-integral-of-power, change-of-variables, closed-box-in-rn, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, fubini-theorem-on-a-box, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, region-between-two-graphs, jordan-measurable-set-examples, elementary-matrices-and-volume-of-boxes, volume-under-linear-map]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, Theorem 7.3.7 의 증명 가운데 Case 3, trench_real_analysis.tex:34927–34964, Figure 7.3.1; 7.3절 연습문제 9, 10, trench_real_analysis.tex:36250–36262; 연습문제 18, 24, 25, trench_real_analysis.tex:36357–36361, 36414–36438, 36439–36446; 7.2 Iterated Integrals and Multiple Integrals, Example 7.2.9, trench_real_analysis.tex:33858–33895, 연습문제 16, 17(a), trench_real_analysis.tex:34259–34270"
    checked: original
    note: "Trench 의 Case 3 은 행 더하기 기본행렬이 직사각형을 보낸 집합이 n = 2 이면 평행사변형, n = 3 이면 평행육면체라 하고(Figure 7.3.1), (1)은 그 n = 2 인 경우를 기본행렬 두 개의 곱으로 계산한다. 7.3절 연습문제 9 는 ax + by 와 cx + dy 가 각각 두 값 사이에 있는 평행사변형의 넓이를 구하라고 하고, 예시 '두 쌍의 평행선 사이의 넓이'는 a = b = c = 1, d = −1 인 경우를 역사상으로 계산한다. 연습문제 10 은 세 일차식으로 정한 평행육면체의 부피를 구하라고 한다. 연습문제 24 의 (a)는 가역행렬의 행으로 정한 n 개의 일차식이 각각 두 값 사이에 있는 영역의 부피를 구하라고 하고, 예시 '두 쌍의 평행선 사이의 넓이'는 그 n = 2 인 경우이기도 하다. 연습문제 25 는 n차원 공의 부피 V_n 으로 타원체 Σ x_j²/a_j² ≤ 1 의 부피를 나타내라고 하고(연습문제 18 은 3차원 타원체의 부피), (3)은 그 n = 2 인 경우를 원판의 부피로 나타낸 것이다. Example 7.2.9 는 좌표평면과 평면 x + y + 2z = 2 로 둘러싸인 사면체 위의 적분을 z 를 바깥에 둔 반복 적분으로 쓰고, 연습문제 7.2.16 과 7.2.17(a)도 좌표평면과 한 평면으로 둘러싸인 사면체를 다룬다. (4)는 마지막 좌표를 바깥에 두고 단면을 낮은 차원의 단체로 보는 같은 발상을 모든 n 에서 귀납으로 쓴다."
  - ref: lebl-basic-analysis-2
    loc: "10.7절 Change of variables, 첫 문단과 Proposition 10.7.1 (p.134); 10.5.4 소절, Exercise 10.5.2 (p.127); 10.6.1 소절, Exercise 10.6.5 (p.133)"
    checked: original
    note: "Lebl 의 Proposition 10.7.1 은 직사각형 R 와 선형사상 A 에서 V(A(R)) = |det(A)| V(R) 라는 진술이고, (1)과 (2)는 R 가 단위 정사각형인 경우이다. Exercise 10.5.2 는 유계인 볼록집합이 조르당 가측임을 보이라고 하고, (4)의 단체는 유계인 볼록집합이다. (4)의 증명은 볼록성을 쓰지 않고 두 그래프 사이의 영역으로 조르당 가측임을 보인다. 10.6절의 Exercise 10.6.5 는 꼭짓점이 주어진 삼각형의 넓이를 그린 정리로 구하라고 한다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl 8.2.3 의 행 더하기 방향을 원문 정의로 대조, vol Δ_n = 1/n!, 평행사변형의 행렬식, 단위 원판 넓이 어림). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$\mathbb{R}^n$, $x_k$, 전단사 $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$, $te_1 \in \mathbb{R}^1$, 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이고, 닫힌 상자와 부피는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이며, 두 그래프 사이의 영역은 [[region-between-two-graphs|두 그래프 사이의 영역]]의 것이다. 기본행렬 $D_k(c)$, $R_{k,j}(c)$는 [[elementary-matrix|기본행렬]]의 것이고, 선형사상 $A$의 행렬 $[A]$는 [[matrix-of-a-linear-map|선형사상의 행렬]]의 것이며, $\det$는 [[determinant|행렬식]]의 것이고, $T_G$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 것이다. 닫힌 공 $C(0_{\mathbb{R}^2}, 1)$은 [[open-ball|열린 공]]의 것이다. 실수의 열의 합 $x_1 + \cdots + x_n$은 [[finite-sum-of-vectors|벡터의 유한 합]]을 $\mathbb{R}$에 쓴 것이고, 계승 $n!$은 [[factorial|계승]]의 것을 실수로 본 것이다. 상 $A(S) = \{Ax : x \in S\}$는 [[image-and-preimage|상과 역상]]의 것이다. $Q$는 $(0, 0)$과 $(1, 1)$이 정하는 $\mathbb{R}^2$의 닫힌 상자이다. 기호 $Q$, $E_{a,d}$, $\Delta_n(s)$, $\Delta_n$은 이 항목 안의 이름이다.

1. (평행사변형) $x$에서의 값이 $(x_1,\ x_1 + 2x_2)$인 선형사상을 $A : \mathbb{R}^2 \to \mathbb{R}^2$라 하자. $[A] = R_{2,1}(1) D_2(2)$이고 $\det [A] = 2$이다.
   $$
   \begin{aligned}
   A(Q) = \{&\varphi(s, t) : 0 \le s \le 1, \\
   &s \le t \le s + 2\}
   \end{aligned}
   $$
   은 조르당 가측이고 $\operatorname{vol}(A(Q)) = 2$이다. 이 값은 [[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)로 계산한 $\int_0^1 \bigl((s + 2) - s\bigr)\,ds$와 같다.
2. (가역이 아닌 선형사상) $x$에서의 값이 $(x_1 + x_2,\ x_1 + x_2)$인 선형사상을 $A : \mathbb{R}^2 \to \mathbb{R}^2$라 하자. $\det [A] = 0$이고
   $$
   A(Q) = \{\varphi(u, u) : 0 \le u \le 2\}
   $$
   이며, 이 선분은 부피가 $0$이다.
3. (타원판) $a$, $d$가 $0$이 아닌 실수이고
   $$
   \begin{aligned}
   E_{a,d} = \{&y \in \mathbb{R}^2 : \\
   &(a^{-1} y_1)^2 \\
   &+ (d^{-1} y_2)^2 \le 1\}
   \end{aligned}
   $$
   라 하자. $E_{a,d}$는 $x$에서의 값이 $(a x_1,\ d x_2)$인 선형사상에 의한 $C(0_{\mathbb{R}^2}, 1)$의 상이고, 조르당 가측이며
   $$
   \operatorname{vol}(E_{a,d}) = |ad| \operatorname{vol}(C(0_{\mathbb{R}^2}, 1))
   $$
   이다. 따라서 $2|ad| \le \operatorname{vol}(E_{a,d}) \le 4|ad|$이다.
4. (단체) $n$이 자연수이고 $s$가 $0$ 이상인 실수일 때
   $$
   \begin{aligned}
   \Delta_n(s) = \{&x \in \mathbb{R}^n : \\
   &\text{모든 } k \text{에서 } 0 \le x_k, \\
   &x_1 + \cdots + x_n \le s\}
   \end{aligned}
   $$
   로 두고 $\Delta_n = \Delta_n(1)$이라 하자.
   - (i) $x \in \Delta_n(s)$이면 모든 $k$에서 $0 \le x_k \le s$이다. 따라서 $\Delta_n(s)$는 모든 값이 $0$인 점과 모든 값이 $s$인 점이 정하는 닫힌 상자에 포함된다. $\Delta_n(0) = \{0_{\mathbb{R}^n}\}$이다.
   - (ii) $\Delta_n$은 조르당 가측이고 $\operatorname{vol}(\Delta_n) = (n!)^{-1}$이다.
   - (iii) $\Delta_n(s)$는 $x$에서의 값이 $sx$인 선형사상에 의한 $\Delta_n$의 상이고, 조르당 가측이며 $\operatorname{vol}(\Delta_n(s)) = s^n (n!)^{-1}$이다.
:::

:::english
Identifications, $\varphi$, $te_1$, $x \frown y$, closed boxes and their volume, sets of content zero, Jordan measurability, volume, regions between two graphs, the elementary matrices $D_k(c)$, $R_{k,j}(c)$, the matrix $[A]$ of a linear map, $\det$, $T_G$ and the closed ball $C(0_{\mathbb{R}^2}, 1)$ are as in the corresponding entries. Sums $x_1 + \cdots + x_n$ of real numbers are finite sums of vectors in $\mathbb{R}$, and $n!$ is the factorial read as a real number. $Q$ is the closed box in $\mathbb{R}^2$ determined by $(0, 0)$ and $(1, 1)$. The symbols $Q$, $E_{a,d}$, $\Delta_n(s)$ and $\Delta_n$ are local to this entry.

1. (A parallelogram) Let $A$ be the linear map with value $(x_1, x_1 + 2x_2)$ at $x$. Then $[A] = R_{2,1}(1) D_2(2)$ and $\det [A] = 2$. The set $A(Q) = \{\varphi(s, t) : 0 \le s \le 1,\ s \le t \le s + 2\}$ is Jordan measurable and $\operatorname{vol}(A(Q)) = 2$, which agrees with $\int_0^1 ((s + 2) - s)\,ds$ computed by (5) of the entry on regions between two graphs.
2. (A map that is not invertible) Let $A$ be the linear map with value $(x_1 + x_2, x_1 + x_2)$ at $x$. Then $\det [A] = 0$, $A(Q) = \{\varphi(u, u) : 0 \le u \le 2\}$, and this segment has content zero.
3. (An elliptical disc) For nonzero reals $a$, $d$, let $E_{a,d} = \{y \in \mathbb{R}^2 : (a^{-1}y_1)^2 + (d^{-1}y_2)^2 \le 1\}$. Then $E_{a,d}$ is the image of $C(0_{\mathbb{R}^2}, 1)$ under the linear map with value $(ax_1, dx_2)$ at $x$; it is Jordan measurable and $\operatorname{vol}(E_{a,d}) = |ad| \operatorname{vol}(C(0_{\mathbb{R}^2}, 1))$. Hence $2|ad| \le \operatorname{vol}(E_{a,d}) \le 4|ad|$.
4. (Simplices) For a natural number $n$ and a real number $s \ge 0$ let $\Delta_n(s)$ be the set of $x \in \mathbb{R}^n$ with $0 \le x_k$ for every $k$ and $x_1 + \cdots + x_n \le s$, and let $\Delta_n = \Delta_n(1)$.
   - (i) If $x \in \Delta_n(s)$, then $0 \le x_k \le s$ for every $k$. Hence $\Delta_n(s)$ is contained in the closed box determined by the point with all values $0$ and the point with all values $s$. Moreover $\Delta_n(0) = \{0_{\mathbb{R}^n}\}$.
   - (ii) $\Delta_n$ is Jordan measurable and $\operatorname{vol}(\Delta_n) = (n!)^{-1}$.
   - (iii) $\Delta_n(s)$ is the image of $\Delta_n$ under the linear map with value $sx$ at $x$; it is Jordan measurable and $\operatorname{vol}(\Delta_n(s)) = s^n (n!)^{-1}$.
:::

## 직관

(1)–(3)은 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 식 "넓이가 $|\det|$배가 된다"를 그림으로 확인하는 예입니다. (1)의 평행사변형은 정사각형을 세로로 두 배 늘인 뒤 위로 밀어 만든 것이고, 밀기는 넓이를 바꾸지 않으므로 넓이는 $2$입니다. (2)는 행렬식이 $0$인 사상이 정사각형을 대각선 위의 선분으로 눌러 버리는 경우입니다. 선분은 길이가 있지만 넓이는 $0$입니다. (3)은 원판의 넓이의 값을 쓰지 않고도 타원판의 넓이가 그 수의 $|ad|$배라는 것을 알려 줍니다.

(4)의 단체는 $n = 1$이면 길이 $1$인 선분, $n = 2$이면 꼭짓점이 원점, $e_1$, $e_2$인 삼각형, $n = 3$이면 사면체입니다. $n \ge 2$이면 마지막 좌표 $t$를 정해 자를 때 단면은 한 차원 낮은 단체를 $1 - t$배로 줄인 것이므로, 그 부피는 $(1 - t)^{n-1}$에 낮은 차원의 부피를 곱한 것이고, 이것을 $t$에 대해 적분하면 $1/n$이 한 번 더 곱해집니다. 그래서 부피는 $1 \cdot \tfrac{1}{2} \cdot \tfrac{1}{3} \cdots \tfrac{1}{n} = (n!)^{-1}$입니다.

## 증명

:::idea
(1)은 기본행렬 둘의 곱으로 [[elementary-matrices-and-volume-of-boxes|기본행렬이 보내는 상자와 부피]]의 (2), (3)을 차례로 씁니다. (2), (3)은 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)입니다. (4)는 $n$에 대한 귀납입니다. 조르당 가측임은 바닥이 상자 $[0, 1]^{n-1}$이고 위 함수가 $\max\{0, 1 - (x_1 + \cdots + x_{n-1})\}$인 두 그래프 사이의 영역에서 부피가 $0$인 면을 빼서 얻고, 부피는 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]로 마지막 좌표를 바깥에 두고 계산합니다.
:::

:::hint
(4)에서 $x = x' \frown te_1$이면 $x_1 + \cdots + x_n = (x'_1 + \cdots + x'_{n-1}) + t$이므로, $x \in \Delta_n$인 것은 $x'$의 좌표와 $t$가 $0$ 이상이고 $x' \in \Delta_{n-1}(1 - t)$인 것과 같습니다.
:::

:::proof
"기본상자 ($n$)"은 [[elementary-matrices-and-volume-of-boxes]], "선형부피 ($n$)"은 [[volume-under-linear-map]], "상자 ($n$)"은 [[closed-box-in-rn]], "부피 0 ($n$)"은 [[set-of-content-zero]], "조르당 ($n$)"은 [[jordan-measurable-set]], "연산 ($n$)"은 [[jordan-measurable-set-operations]], "영역 ($n$)"은 [[region-between-two-graphs]], "대응 ($n$)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응]], "행렬식 ($n$)"은 [[determinant]], "곱 행렬식 ($n$)"은 [[determinant-of-product]], "기본 ($n$)"은 [[elementary-matrix]], "좌표 연속 ($n$)"은 [[continuity-of-maps-into-rn]], "절댓값 ($n$)"은 [[absolute-value]]의 번호이다. 대응 (3)에 의해 $\mathbb{R}^2$의 모든 $y$는 $y = \varphi(y_1, y_2)$이다. 실수의 열의 합에 관한 (H0)–(H6)은 [[finite-sum-of-vectors|벡터의 유한 합]]의 것이다.

**1의 증명.** $Ae_1 = (1, 1)$, $Ae_2 = (0, 2)$이므로 $[A]$는 첫째 행이 $1, 0$이고 둘째 행이 $1, 2$인 행렬이다. 기본 (2)에 의해 $D_2(2)$는 $I_2$의 둘째 행에 $2$를 곱한 행렬, $R_{2,1}(1) D_2(2)$는 그 둘째 행에 첫째 행을 더한 행렬이므로 $[A]$와 같다. 행렬식 (4)에 의해 $\det [A] = 1 \cdot 2 - 1 \cdot 0 = 2$이다.

기본상자 (2)에 의해 $T_{D_2(2)}(Q)$는 $(0, 0)$과 $(1, 2)$가 정하는 닫힌 상자 $Q'$이다. 기본상자 (3)의 (i)을 $k = 2$, $j = 1$, $c = 1$과 $Q'$에 쓰면 $T_{R_{2,1}(1)}(Q')$는 $0 \le y_1 \le 1$이고 $y_1 \le y_2 \le 2 + y_1$인 $y$ 전체이다. [[matrix-product|행렬의 곱]]의 (1)과 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 $A = T_{[A]} = T_{R_{2,1}(1)} \circ T_{D_2(2)}$이므로 $A(Q) = T_{R_{2,1}(1)}(Q')$이고, $y = \varphi(y_1, y_2)$로 쓰면 이것이 진술의 집합이다. 기본상자 (3)의 (iii)에 의해 $A(Q)$는 조르당 가측이고 $\operatorname{vol}(A(Q)) = \operatorname{vol}(Q') = 1 \cdot 2 = 2$이다(상자 (7)의 (ii)). 이 값은 선형부피 (3)의 $|\det [A]| \operatorname{vol}(Q) = 2 \cdot 1$과도 같다.

영역 (5)를 $a = 0$, $b = 1$, $g_0(s) = s$, $h_0(s) = s + 2$에 쓰면 $W_0 = A(Q)$이고 $\operatorname{vol}(A(Q)) = \int_0^1 \bigl((s + 2) - s\bigr)\,ds = \int_0^1 2\,ds = 2$이다([[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)의 $n = 0$과 [[linearity-of-the-integral|적분의 선형성]]의 (4)).

**2의 증명.** $[A]$는 네 성분이 모두 $1$인 행렬이므로 행렬식 (4)에 의해 $\det [A] = 1 \cdot 1 - 1 \cdot 1 = 0$이다. $x \in Q$이면 $u = x_1 + x_2$는 $0 \le u \le 2$이고 $Ax = \varphi(u, u)$이다. 거꾸로 $0 \le u \le 2$이면 $x = \varphi(u/2, u/2) \in Q$이고 $Ax = \varphi(u, u)$이다. 그래서 $A(Q)$는 진술의 선분이다. $Q$는 조르당 (4)에 의해 조르당 가측이므로, 선형부피 (3)에 의해 $A(Q)$는 조르당 가측이고 $\operatorname{vol}(A(Q)) = |0| \cdot 1 = 0$이다. 조르당 (3)에 의해 $A(Q)$는 부피가 $0$이다.

**3의 증명.** $x$에서의 값이 $(a x_1,\ d x_2)$인 사상을 $A$라 하자. $y = Ax$이면 $a^{-1} y_1 = x_1$, $d^{-1} y_2 = x_2$이므로 $x_1^2 + x_2^2 \le 1$인 것은 정확히 $y \in E_{a,d}$일 때이다. 거꾸로 $y \in E_{a,d}$이면 $x = (a^{-1} y_1,\ d^{-1} y_2)$가 $x_1^2 + x_2^2 \le 1$을 만족하고 $Ax = y$이다. [[jordan-measurable-set-examples|조르당 가측 집합의 예]]의 (2)에 의해 $x_1^2 + x_2^2 \le 1$인 점 전체는 $C(0_{\mathbb{R}^2}, 1)$이고 조르당 가측이며 $2 \le \operatorname{vol}(C(0_{\mathbb{R}^2}, 1)) \le 4$이다. 따라서 $E_{a,d} = A(C(0_{\mathbb{R}^2}, 1))$이다. $Ae_1 = (a, 0)$, $Ae_2 = (0, d)$이므로 행렬식 (4)에 의해 $\det [A] = ad - 0 \cdot 0 = ad$이다. 선형부피 (3)에 의해 $E_{a,d}$는 조르당 가측이고 부피가 $|ad| \operatorname{vol}(C(0_{\mathbb{R}^2}, 1))$이다. 절댓값 (2)에 의해 $0 \le |ad|$이므로 부등식에 $|ad|$를 곱하면 마지막 부등식이 나온다.

**4의 증명.** 먼저 다음을 보이자.

> (가) $p \ge 1$이 정수이고 길이 $p$인 실수의 열 $v_1, \dots, v_p$의 모든 항이 $0$ 이상이면, $0 \le v_1 + \cdots + v_p$이고 모든 $k$에서 $v_k \le v_1 + \cdots + v_p$이다.

모든 항이 $0$인 길이 $p$인 열의 합은 (H5)에 의해 $0$이므로 [[geometric-at-most-algebraic|기하적 중복도는 대수적 중복도 이하]]의 (1)에 의해 $0 \le v_1 + \cdots + v_p$이다. $k$번째 항을 지운 길이 $p - 1$인 열의 합을 $w$라 하면 같은 이유로 $0 \le w$이고(빈 열이면 $w = 0$), (H6)에 의해 $v_1 + \cdots + v_p = w + v_k \ge v_k$이다.

(i) $x \in \Delta_n(s)$이면 (가)에 의해 $0 \le x_k \le x_1 + \cdots + x_n \le s$이다. 따라서 $x$는 진술의 상자에 든다. $s = 0$이면 모든 $x_k$가 $0$이므로 $x = 0_{\mathbb{R}^n}$이고, 거꾸로 (H5)에 의해 $0_{\mathbb{R}^n}$의 좌표의 합은 $0$이므로 $0_{\mathbb{R}^n} \in \Delta_n(0)$이다.

(ii)가 어떤 $n$에서 성립하면 같은 $n$에서 (iii)이 성립함을 먼저 보이자. $x$에서의 값이 $sx$인 사상을 $A_s$라 하자. $x \in \Delta_n$이면 $sx$의 좌표 $s x_k$는 $0$ 이상이고 (H4)에 의해 그 합은 $s(x_1 + \cdots + x_n) \le s$이므로 $sx \in \Delta_n(s)$이다. 거꾸로 $y \in \Delta_n(s)$일 때, $0 < s$이면 같은 이유로 $s^{-1} y \in \Delta_n$이고 $y = A_s(s^{-1}y)$이며, $s = 0$이면 (i)에 의해 $y = 0_{\mathbb{R}^n} = A_0(0_{\mathbb{R}^n})$이고 $0_{\mathbb{R}^n} \in \Delta_n$이다. 따라서 $\Delta_n(s) = A_s(\Delta_n)$이다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (4), (5)에 의해 $[A_s] = sI_n$이고, 곱 행렬식 (4)에 의해 $\det [A_s] = s^n$이며, [[power-of-a-real-number|실수의 거듭제곱]]의 (4)와 $0 \le s$에서의 절댓값 (1)에 의해 $|s^n| = |s|^n = s^n$이다. 선형부피 (3)에 의해 $\Delta_n(s)$는 조르당 가측이고 부피가 $s^n (n!)^{-1}$이다.

이제 (ii)를 $n$에 대한 귀납으로 보인다. $n = 1$이면 (H0)에 의해 $\Delta_1 = \{x \in \mathbb{R}^1 : 0 \le x_1 \le 1\} = \{te_1 : 0 \le t \le 1\}$이고(대응 (2)), 상자 (7)의 (i)과 조르당 (4)에 의해 조르당 가측이며 부피는 $1 = (1!)^{-1}$이다([[factorial|계승]]의 (1)).

$n \ge 2$이고 $n - 1$에서 (ii)가 성립한다고 하자. 위에서 본 것에 의해 $n - 1$에서 (iii)도 성립한다. $B$를 $\mathbb{R}^{n-1}$에서 모든 값이 $0$인 점과 모든 값이 $1$인 점 $\mathbf{1}$이 정하는 비퇴화 닫힌 상자라 하고, $x' \in \mathbb{R}^{n-1}$에서의 값이 $x'_1 + \cdots + x'_{n-1}$인 함수를 $\sigma$라 하자. [[standard-inner-product|표준내적]]의 정의에 의해 $\sigma(x') = \langle x', \mathbf{1} \rangle$이므로, 좌표 연속 (4)의 (i)(평행이동 $0$으로 항등함수가 연속)과 (3)에 의해 $\sigma$는 연속이고, (2)에 의해 $1 - \sigma$도 연속이다.

$h(x') = \max\{0, 1 - \sigma(x')\}$로 정한 $h : B \to \mathbb{R}$가 연속임을 보이자. 실수 $v$, $w$에서 $|\max\{0, v\} - \max\{0, w\}| \le |v - w|$이다. $v$, $w$가 모두 $0$ 이상이면 왼쪽이 $|v - w|$이고, 모두 음수이면 왼쪽이 $0$이며, $w < 0 \le v$이면 왼쪽이 $v \le v - w$이다(나머지 경우는 $v$와 $w$를 바꾼 것이다). $p \in B$이고 $\varepsilon$이 양수이면 $1 - \sigma$의 연속([[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]])에 의해 양수 $\delta$가 있어 $\lVert x' - p \rVert < \delta$이면 $|(1 - \sigma(x')) - (1 - \sigma(p))| < \varepsilon$이고, 그러면 $|h(x') - h(p)| < \varepsilon$이다. 값이 $0$인 상수함수 $g : B \to \mathbb{R}$는 좌표 연속 (2)에 의해 연속이고 $g \le h$이다. 영역 (1)–(3)을 $m = n - 1$과 이 $B$, $g$, $h$에 쓰고, 그때의 영역을 $W$라 하자. 영역 (1)에 의해 $W$는 조르당 가측이다.

대응 (4)의 (i)에 의해 $\mathbb{R}^n$의 모든 $x$는 정확히 하나의 $x' \in \mathbb{R}^{n-1}$과 실수 $t$로 $x = x' \frown te_1$이고, $i \le n - 1$에서 $x_i = x'_i$, $x_n = t$이다. 합의 정의에 의해 $x_1 + \cdots + x_n = \sigma(x') + t$이다.

- $\Delta_n \subseteq W$이다. $x \in \Delta_n$이면 $x'$의 좌표와 $t$는 $0$ 이상이고 (i)에 의해 $1$ 이하이므로 $x' \in B$이다. $0 \le t$이고 $\sigma(x') + t \le 1$이므로 $0 \le t \le 1 - \sigma(x') = h(x')$이다.
- $W - \Delta_n \subseteq B \frown \{te_1 : 0 \le t \le 0\}$이다. $x \in W$이고 $x \notin \Delta_n$이라 하자. $x' \in B$이므로 $x'$의 좌표는 $0$ 이상이고 $0 = g(x') \le t$이다. $\sigma(x') \le 1$이면 $t \le h(x') = 1 - \sigma(x')$이므로 $x \in \Delta_n$이 되어 어긋난다. 그래서 $1 < \sigma(x')$이고 $h(x') = 0$이므로 $t = 0$이다.

상자 (7)의 (i), (8)에 의해 $B \frown \{te_1 : 0 \le t \le 0\}$은 퇴화 닫힌 상자이므로 부피 0 (1)의 (iv), (i)에 의해 $W - \Delta_n$은 부피가 $0$이다. $\Delta_n \subseteq W$이므로 $\Delta_n = W - (W - \Delta_n)$이고, 연산 (6)에 의해 $\Delta_n$은 조르당 가측이다.

부피를 구하자. $S' = \{te_1 : 0 \le t \le 1\}$로 두면 상자 (8)에 의해 $B \frown S'$은 $\mathbb{R}^n$에서 모든 값이 $0$인 점과 $1$인 점이 정하는 비퇴화 닫힌 상자이고, (i)에 의해 $\Delta_n \subseteq B \frown S'$이다. 조르당 (1)의 (i)에 의해 $\Delta_n$의 지시함수를 $B \frown S'$로 제한한 함수 $f$는 리만 적분가능하고 $\int_{B \frown S'} f = \operatorname{vol}(\Delta_n)$이다. $y = te_1 \in S'$이면 $0 \le t$이므로, 위의 합의 등식에 의해 $x' \in B$에서 $x' \frown te_1 \in \Delta_n$인 것은 정확히 $x' \in \Delta_{n-1}(1 - t)$일 때이다. 그래서 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 단면 $w_y$는 $\Delta_{n-1}(1 - t)$의 지시함수를 $B$로 제한한 것이다. $0 \le 1 - t \le 1$이므로 (i)에 의해 $\Delta_{n-1}(1 - t) \subseteq B$이고, $n - 1$에서의 (iii)과 조르당 (1)의 (i)에 의해 $w_y$는 리만 적분가능하며
$$
\int_B w_y = (1 - t)^{n-1} \bigl((n - 1)!\bigr)^{-1}
$$
이다. 푸비니 정리의 (4)의 (iii)에 의해 $te_1$에서의 값이 이 수인 함수 $k : S' \to \mathbb{R}$는 리만 적분가능하고 $\int_{S'} k = \operatorname{vol}(\Delta_n)$이다. [[riemann-integral-on-a-box-in-low-dimensions|낮은 차원의 상자 위의 리만 적분]]의 (1)의 (iv)에 의해 $\int_{S'} k = \int_0^1 (1 - t)^{n-1} \bigl((n - 1)!\bigr)^{-1}\,dt$이다.

$p_{n-1}$을 $x$에서의 값이 $x^{n-1}$인 함수 $\mathbb{R} \to \mathbb{R}$라 하면 [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1)에 의해 연속이다. [[change-of-variables|치환적분]]의 (3)을 기울기 $-1$, 상수 $1$, $[0, 1]$에 쓰면
$$
\begin{aligned}
&\int_0^1 (-1)(1 - t)^{n-1}\,dt \\
&\quad = \int_1^0 p_{n-1} = -\int_0^1 p_{n-1} \\
&\quad = -n^{-1}
\end{aligned}
$$
이다. 가운데 등식은 [[oriented-integral|방향 있는 적분]]의 정의이고, 마지막 등식은 원시함수와 거듭제곱의 적분의 (3)이다. 적분의 선형성의 (4)에 의해 $\int_0^1 (1 - t)^{n-1}\,dt = n^{-1}$이고
$$
\operatorname{vol}(\Delta_n) = \bigl((n - 1)!\bigr)^{-1} n^{-1} = (n!)^{-1}
$$
이다. 마지막 등식은 계승의 (1)의 $n! = (n - 1)! \cdot n$이다. 이로써 (ii)가 모든 $n$에서 성립하고, 위에서 본 것에 의해 (iii)도 그렇다.
:::

## 예시와 반례

:::example[두 쌍의 평행선 사이의 넓이]
$1 \le x_1 + x_2 \le 2$이고 $0 \le x_1 - x_2 \le 1$인 $x \in \mathbb{R}^2$ 전체를 $P$라 합시다. $P$는 두 쌍의 평행선으로 둘러싸인 평행사변형입니다. $y$에서의 값이 $\bigl(\tfrac{1}{2}(y_1 + y_2),\ \tfrac{1}{2}(y_1 - y_2)\bigr)$인 선형사상을 $A$라 하면, $x = Ay$일 때 $x_1 + x_2 = y_1$, $x_1 - x_2 = y_2$이므로 $(1, 0)$과 $(2, 1)$이 정하는 닫힌 상자 $Q''$의 점 $y$는 $P$의 점 $Ay$로 갑니다. 거꾸로 $x \in P$이면 $y = (x_1 + x_2,\ x_1 - x_2)$가 $Q''$에 들고 $Ay = x$입니다. 그래서 $P = A(Q'')$입니다. $\det [A] = \tfrac{1}{2} \cdot (-\tfrac{1}{2}) - \tfrac{1}{2} \cdot \tfrac{1}{2} = -\tfrac{1}{2}$이므로 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)에 의해 넓이는 $\tfrac{1}{2} \cdot 1 = \tfrac{1}{2}$입니다. 여기처럼 두 일차식의 계수로 만든 행렬이 가역이면, 두 일차식이 각각 두 값 사이에 있는 영역은 그 일차식들을 좌표로 삼는 사상의 역사상으로 상자를 보낸 것이라, 넓이를 상자의 넓이와 행렬식으로 바로 얻습니다.
:::

## 확인 질문

:::check[(4)의 $\Delta_2$와 조르당 가측 집합의 예의 (1)의 삼각형 $S_1$은 넓이가 같은가?]
같습니다. $S_1$은 [[jordan-measurable-set-examples|조르당 가측 집합의 예]]의 (1)의 $\{\varphi(s, t) : 0 \le s \le 1,\ 0 \le t \le s\}$입니다. $x$에서의 값이 $(x_1 + x_2,\ x_1)$인 선형사상 $A$를 보면, $x \in \Delta_2$일 때 $s = x_1 + x_2$와 $t = x_1$은 $0 \le t \le s \le 1$을 만족하고, 거꾸로 $0 \le t \le s \le 1$이면 $x = (t,\ s - t) \in \Delta_2$가 $Ax = \varphi(s, t)$를 만족합니다. 그래서 $A(\Delta_2) = S_1$입니다. $\det [A] = 1 \cdot 0 - 1 \cdot 1 = -1$이므로 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)에 의해 $\operatorname{vol}(S_1) = |-1| \cdot \tfrac{1}{2} = \tfrac{1}{2}$이고, 그 항목에서 구한 값과 같습니다.
:::

:::check[(4)의 (iii)에서 $s = 0$이면 선형사상 $A_0$이 가역이 아닌데 식이 맞는가?]
맞습니다. $A_0$은 영사상이고 $\det [A_0] = 0^n = 0$이므로 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)은 $\operatorname{vol}(\Delta_n(0)) = 0$이라고 말합니다. 실제로 (i)에 의해 $\Delta_n(0) = \{0_{\mathbb{R}^n}\}$은 점 하나이고 부피가 $0$입니다. 증명에서 $t = 1$인 단면 $\Delta_{n-1}(0)$이 이 경우입니다.
:::
