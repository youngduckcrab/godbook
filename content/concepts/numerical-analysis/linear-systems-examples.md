---
title: 연립일차방정식의 직접법의 예
title_en: Examples for Direct Methods and Conditioning
aliases: [작은 피벗, 힐베르트 행렬, 작은 잔차와 큰 오차, small pivot, Hilbert matrix, ill-conditioned matrix, small residual and large error]
kind: proposition
field: numerical-analysis
msc: ["65F05", "65F35"]
level: undergrad
summary: 2 × 2 와 3 × 3 행렬로 직접법에서 오차가 커지는 세 가지 모습을 끝까지 계산한다. 첫째는 조건수가 작은 행렬에서 작은 피벗으로 나눈 탓에 답이 틀리고 행을 바꾸면 고쳐지는 것, 둘째는 힐베르트 행렬처럼 조건수가 큰 행렬에서 오른쪽 변의 작은 변화가 해를 크게 바꾸는 것, 셋째는 잔차가 작은데도 해의 상대 오차가 큰 것이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, real-power, floor-function, matrix, matrix-vector-product, matrix-product, invertible-matrix, inverse-matrix-properties, self-adjoint-map, determinant, sylvester-criterion, positive-definite-matrix, largest-singular-value, standard-inner-product, norm-in-inner-product-space, lp-space-on-a-set, lu-factorization, induced-matrix-norm, condition-number, rounding-model]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Gaussian Elimination with Backward Substitution, solve_equ_C.tex:207–284 (유효숫자 다섯 개로 셈하는 예); Error estimates, solve_equ_C.tex:797–835; Exercises, solve_equ_C.tex:1125–1174; Orthogonal Polynomials and Least Square Approximation, approx_funct_A.tex:816–828; Nonlinear Modelling, approx_funct_C.tex:113–122"
    checked: original
    note: "(1)은 207–284 줄처럼 피벗을 고르는 방법에 따라 답이 달라지는 것을 보이는 예이다. 출처의 행렬에서는 첫 열에서 절댓값이 가장 큰 성분을 골라도 답이 그대로 틀리고, 행의 크기로 나누어 고르면 고쳐진다. 출처는 정해진 수로 한 번 셈하고, 이 항목은 유효숫자의 개수 t 와 피벗 10⁻ᵐ 이 m ≥ t + 1 인 모든 경우를 증명한다. (3)은 797–835 줄의 두 행이 거의 비례하는 2 × 2 행렬과 같은 발상이고 행렬은 다르다. 연습문제 1125–1174 줄도 두 행이 거의 같은 2 × 2 행렬에서 해의 오차를 셈하게 한다. approx_funct_A.tex 는 구간 [a, b] 위의 단항식의 적분이 성분인 행렬을 힐베르트 행렬이라 부르고 ill-conditioned 라고 적는다. 구간이 [0, 1] 이면 (2)와 같은 꼴이다. approx_funct_C.tex:121 은 같은 이름을 자료점의 거듭제곱의 합이 성분인 다른 행렬에 쓴다."
  - ref: vaes-numerical-analysis
    loc: "Gaussian elimination with pivoting, notes/mainmatter/linear_equations/linear_direct.typ:407–425; Conditioning, linear_equations/linear_conditioning.typ:11–49; Exercises, linear_equations/linear_exercises.typ:40–50"
    checked: original
    note: "416–418 줄은 행을 바꾸는 것이 L 과 U 의 조건수를 줄여 준다고 적고((1)의 (iv)와 관계된다), 422 줄은 그 엄밀한 설명이 강의의 범위 밖이라고 한다. 연습문제 40–50 줄은 행을 바꿀 때와 바꾸지 않을 때의 L, U 의 조건수를 셈으로 견주게 한다. 11–49 줄의 예는 성분이 거의 같은 2 × 2 행렬에서 해의 오차가 커지는 것이고, (2), (3)과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
LU 분해와 두 대입은 [[lu-factorization|LU 분해]], $\lVert \cdot \rVert_{\mathrm{row}}$는 [[induced-matrix-norm|유도 행렬 노름]], $\operatorname{cond}$, $\operatorname{cond}_{\mathrm{row}}$, 잔차와 상대 오차는 [[condition-number|행렬의 조건수]]의 것이고, 유효숫자 $t$개의 산술 $\mathsf{fl}_+$, $\mathsf{fl}_\times$, $\mathsf{fl}_\div$는 [[rounding-model|반올림 모형]]의 (5)의 것이다. 상대 오차와 오른쪽 변의 상대적인 변화는 [[lp-space-on-a-set|최댓값 노름]] $\lVert \cdot \rVert_{\ell^\infty}$로 잰다. 다음이 성립한다.

1. (작은 피벗) $t$, $m$이 $m \ge t + 1$인 자연수이고 $\varepsilon = 10^{-m}$이며
   $$
   A = \begin{pmatrix} \varepsilon & 1 \\ 1 & 1 \end{pmatrix}, \qquad b = (1, 2)
   $$
   라 하자.
   - (i) $A$는 가역이고 $Ax = b$의 해는 $x = \Bigl( \dfrac{1}{1 - \varepsilon}, \dfrac{1 - 2\varepsilon}{1 - \varepsilon} \Bigr)$이며 $\operatorname{cond}_{\mathrm{row}}(A) = \dfrac{4}{1 - \varepsilon}$이다.
   - (ii) (그대로 소거) 유효숫자 $t$개의 산술로 다음을 차례로 셈하면 $\hat{x}_2 = 1$, $\hat{x}_1 = 0$이다.
     $$
     \begin{aligned}
     l &= \mathsf{fl}_\div(1, \varepsilon), \\
     p &= \mathsf{fl}_+(1, -\mathsf{fl}_\times(l, 1)), \\
     q &= \mathsf{fl}_+(2, -\mathsf{fl}_\times(l, 1)), \\
     \hat{x}_2 &= \mathsf{fl}_\div(q, p), \\
     h &= \mathsf{fl}_+(1, -\mathsf{fl}_\times(1, \hat{x}_2)), \\
     \hat{x}_1 &= \mathsf{fl}_\div(h, \varepsilon)
     \end{aligned}
     $$
   - (iii) (행을 바꾸어 소거) 두 행을 바꾼 방정식에서 같은 산술로 다음을 차례로 셈하면 $\hat{x}_2 = 1$, $\hat{x}_1 = 1$이고, $\hat{x} = (1, 1)$은 $\lVert \hat{x} - x \rVert_{\ell^\infty} = \dfrac{\varepsilon}{1 - \varepsilon}$을 만족한다.
     $$
     \begin{aligned}
     l' &= \mathsf{fl}_\div(\varepsilon, 1), \\
     p' &= \mathsf{fl}_+(1, -\mathsf{fl}_\times(l', 1)), \\
     q' &= \mathsf{fl}_+(1, -\mathsf{fl}_\times(l', 2)), \\
     \hat{x}_2 &= \mathsf{fl}_\div(q', p'), \\
     h' &= \mathsf{fl}_+(2, -\mathsf{fl}_\times(1, \hat{x}_2)), \\
     \hat{x}_1 &= \mathsf{fl}_\div(h', 1)
     \end{aligned}
     $$
   - (iv) $A$의 LU 분해의 $L = \begin{pmatrix} 1 & 0 \\ 1/\varepsilon & 1 \end{pmatrix}$은 $\operatorname{cond}_{\mathrm{row}}(L) = (1 + 1/\varepsilon)^2$이다.
2. (힐베르트 행렬) $(j, k)$ 성분이 $1/(j + k - 1)$인 $3 \times 3$ 행렬을 $H$라 하자.
   - (i) $H$는 양의 정부호이고
     $$
     \begin{aligned}
     &H^{-1} = \\
     &\begin{pmatrix} 9 & -36 & 30 \\ -36 & 192 & -180 \\ 30 & -180 & 180 \end{pmatrix}
     \end{aligned}
     $$
     이다. $\lVert H \rVert_{\mathrm{row}} = 11/6$, $\lVert H^{-1} \rVert_{\mathrm{row}} = 408$, $\operatorname{cond}_{\mathrm{row}}(H) = 748$이고 $309 < \operatorname{cond}(H) \le 748$이다.
   - (ii) $b = (11/6, 13/12, 47/60)$이면 $Hx = b$의 해는 $(1, 1, 1)$이고, $\tilde{b} = (9/5, 11/10, 39/50)$이면 $H\tilde{x} = \tilde{b}$의 해는 $(0, 6, -18/5)$이다. 오른쪽 변의 상대적인 변화는 $1/55$이고 해의 상대 오차는 $5$이다.
3. (작은 잔차와 큰 오차) $A = \begin{pmatrix} 8 & 13 \\ 13 & 21 \end{pmatrix}$, $b = (21, 34)$이면 해는 $x = (1, 1)$이고 $\operatorname{cond}_{\mathrm{row}}(A) = 1156$이다. $y = (22/5, -11/10)$의 잔차는 $(1/10, -1/10)$이지만 상대 오차는 $17/5$이다. 이때 행렬의 조건수의 (5)의 오른쪽 부등식에서 등호가 성립한다.
:::

:::english
LU factorizations and the two substitutions are as in the entry on LU factorization, $\lVert \cdot \rVert_{\mathrm{row}}$ is as in the entry on induced matrix norms, $\operatorname{cond}$, $\operatorname{cond}_{\mathrm{row}}$, residuals and relative errors are as in the entry on condition numbers, and the arithmetic with $t$ significant digits $\mathsf{fl}_+$, $\mathsf{fl}_\times$, $\mathsf{fl}_\div$ is that of (5) of the entry on the model of rounding. Relative errors and relative changes of the right-hand side are measured in the maximum norm $\lVert \cdot \rVert_{\ell^\infty}$. The following hold.

1. (A small pivot) Let $t$, $m$ be natural numbers with $m \ge t + 1$, let $\varepsilon = 10^{-m}$, and let
   $$
   A = \begin{pmatrix} \varepsilon & 1 \\ 1 & 1 \end{pmatrix}, \qquad b = (1, 2).
   $$
   - (i) $A$ is invertible, the solution of $Ax = b$ is $x = \Bigl( \dfrac{1}{1 - \varepsilon}, \dfrac{1 - 2\varepsilon}{1 - \varepsilon} \Bigr)$, and $\operatorname{cond}_{\mathrm{row}}(A) = \dfrac{4}{1 - \varepsilon}$.
   - (ii) (Elimination as it stands) Computing the following in order in the arithmetic with $t$ significant digits gives $\hat{x}_2 = 1$ and $\hat{x}_1 = 0$.
     $$
     \begin{aligned}
     l &= \mathsf{fl}_\div(1, \varepsilon), \\
     p &= \mathsf{fl}_+(1, -\mathsf{fl}_\times(l, 1)), \\
     q &= \mathsf{fl}_+(2, -\mathsf{fl}_\times(l, 1)), \\
     \hat{x}_2 &= \mathsf{fl}_\div(q, p), \\
     h &= \mathsf{fl}_+(1, -\mathsf{fl}_\times(1, \hat{x}_2)), \\
     \hat{x}_1 &= \mathsf{fl}_\div(h, \varepsilon)
     \end{aligned}
     $$
   - (iii) (Elimination after exchanging rows) For the equations with the two rows exchanged, computing the following in order in the same arithmetic gives $\hat{x}_2 = 1$ and $\hat{x}_1 = 1$, and $\hat{x} = (1, 1)$ satisfies $\lVert \hat{x} - x \rVert_{\ell^\infty} = \dfrac{\varepsilon}{1 - \varepsilon}$.
     $$
     \begin{aligned}
     l' &= \mathsf{fl}_\div(\varepsilon, 1), \\
     p' &= \mathsf{fl}_+(1, -\mathsf{fl}_\times(l', 1)), \\
     q' &= \mathsf{fl}_+(1, -\mathsf{fl}_\times(l', 2)), \\
     \hat{x}_2 &= \mathsf{fl}_\div(q', p'), \\
     h' &= \mathsf{fl}_+(2, -\mathsf{fl}_\times(1, \hat{x}_2)), \\
     \hat{x}_1 &= \mathsf{fl}_\div(h', 1)
     \end{aligned}
     $$
   - (iv) The matrix $L = \begin{pmatrix} 1 & 0 \\ 1/\varepsilon & 1 \end{pmatrix}$ of the LU factorization of $A$ has $\operatorname{cond}_{\mathrm{row}}(L) = (1 + 1/\varepsilon)^2$.
2. (Hilbert matrix) Let $H$ be the $3 \times 3$ matrix whose $(j, k)$ entry is $1/(j + k - 1)$.
   - (i) $H$ is positive definite and
     $$
     \begin{aligned}
     &H^{-1} = \\
     &\begin{pmatrix} 9 & -36 & 30 \\ -36 & 192 & -180 \\ 30 & -180 & 180 \end{pmatrix}.
     \end{aligned}
     $$
     Moreover $\lVert H \rVert_{\mathrm{row}} = 11/6$, $\lVert H^{-1} \rVert_{\mathrm{row}} = 408$, $\operatorname{cond}_{\mathrm{row}}(H) = 748$ and $309 < \operatorname{cond}(H) \le 748$.
   - (ii) If $b = (11/6, 13/12, 47/60)$, the solution of $Hx = b$ is $(1, 1, 1)$, and if $\tilde{b} = (9/5, 11/10, 39/50)$, the solution of $H\tilde{x} = \tilde{b}$ is $(0, 6, -18/5)$. The relative change of the right-hand side is $1/55$ and the relative error of the solution is $5$.
3. (Small residual and large error) If $A = \begin{pmatrix} 8 & 13 \\ 13 & 21 \end{pmatrix}$ and $b = (21, 34)$, then the solution is $x = (1, 1)$ and $\operatorname{cond}_{\mathrm{row}}(A) = 1156$. The residual of $y = (22/5, -11/10)$ is $(1/10, -1/10)$, but its relative error is $17/5$. In this case equality holds in the right-hand inequality of (5) of the entry on condition numbers.
:::

## 직관

해가 틀리게 나오는 까닭에는 두 가지가 있습니다. 하나는 문제 자체가 예민한 것이고, 다른 하나는 푸는 차례가 나쁜 것입니다.

(1)의 행렬은 조건수가 $4$ 남짓이라 문제는 예민하지 않습니다. 그런데 아주 작은 피벗 $\varepsilon$으로 나누면 배수 $1/\varepsilon$이 커지고, 둘째 행에 있던 $1$과 $2$는 그 큰 수에 묻혀 반올림에서 사라집니다. 사라진 것은 둘째 방정식의 정보입니다. 남은 셈은 첫째 방정식만 쓰게 되고, $x_2$를 $1$로 얻은 뒤 $1 - x_2$를 $\varepsilon$으로 나누면서 $x_1$이 통째로 틀립니다. 행을 먼저 바꾸면 배수가 $\varepsilon$이 되어, 사라지는 것은 $\varepsilon$ 크기의 양뿐입니다. (iv)는 같은 일을 조건수로 말합니다. $A$는 멀쩡해도 분해해서 얻은 $L$의 조건수가 아주 크므로, 두 단계로 나누어 푸는 문제가 원래 문제보다 예민해졌습니다.

(2)와 (3)은 문제 자체가 예민한 경우입니다. 여기서는 셈을 반올림 없이 해도 자료의 작은 변화가 해를 크게 바꿉니다. 행을 바꾸는 것으로는 고칠 수 없습니다. (3)은 잔차가 작다는 것만 보고 답을 믿으면 안 되는 까닭이기도 합니다.

## 증명

:::idea
(1)은 $10^m$에 가까운 수 $10^m - 1$, $10^m - 2$가 유효숫자 $t$개로는 $10^m$이 되고, $1 - \varepsilon$, $1 - 2\varepsilon$이 $1$이 된다는 것이 전부이다. (2)와 (3)은 역행렬을 곱해 확인하고, $\operatorname{cond}(H)$의 아래 어림은 표준기저의 벡터 둘을 넣어 얻는다.
:::

:::proof
**(1).** (i) $\det A = \varepsilon - 1 \ne 0$이므로 $A$는 가역이고
$$
A^{-1} = \frac{1}{1 - \varepsilon} \begin{pmatrix} -1 & 1 \\ 1 & -\varepsilon \end{pmatrix}
$$
이다. $A^{-1}b$를 셈하면 진술의 $x$이다. $\lVert A \rVert_{\mathrm{row}} = 2$이고 $\lVert A^{-1} \rVert_{\mathrm{row}} = 2/(1 - \varepsilon)$이다.

(ii) $0$이 아닌 정수 $c$가 $|c| \le 9$이고 $k$가 정수이면, $e(10^k c) = k + 1$이고 $10^{t - k - 1} \cdot 10^k c = 10^{t-1}c$는 정수이므로 반올림 모형의 (5)의 (iii)에 의해 $\operatorname{rd}_t(10^k c) = 10^k c$이다. 이것을 (가)라 하자. (가)에 의해 $l = 10^m$이고 $\mathsf{fl}_\times(l, 1) = 10^m$이다.

$c \in \{1, 2\}$이면 $\operatorname{rd}_t(c - 10^m) = -10^m$임을 보인다. $m \ge 2$이므로 $10^{m-1} \le 10^m - c < 10^m$이고 $e(c - 10^m) = m$이다. 또
$$
\begin{aligned}
&10^{t-m}(c - 10^m) + \frac{1}{2} \\
&\quad = -10^t + 10^{t-m}c + \frac{1}{2}
\end{aligned}
$$
이고 $0 < 10^{t-m}c \le 1/5$이므로 이 수의 바닥은 $-10^t$이다. 여기에 $10^{m-t}$을 곱하면 $-10^m$이다.

따라서 $p = q = -10^m$이고, (가)에 의해 $\hat{x}_2 = 1$이다. $\mathsf{fl}_\times(1, 1) = 1$이고 $h = \mathsf{fl}_+(1, -1) = 0$이므로 $\hat{x}_1 = 0$이다.

(iii) (가)에 의해 $l' = \varepsilon$, $\mathsf{fl}_\times(l', 1) = \varepsilon$, $\mathsf{fl}_\times(l', 2) = 2\varepsilon$이다. $c \in \{1, 2\}$이면 $10^{-1} \le 1 - c\varepsilon < 1$이므로 $e(1 - c\varepsilon) = 0$이고
$$
10^t(1 - c\varepsilon) + \frac{1}{2} = 10^t - 10^{t-m}c + \frac{1}{2}
$$
의 바닥은 $10^t$이다. 따라서 $p' = q' = 1$이고 $\hat{x}_2 = 1$이다. (가)에 의해 $h' = \mathsf{fl}_+(2, -1) = 1$이고 $\hat{x}_1 = 1$이다. $x - \hat{x} = \Bigl( \dfrac{\varepsilon}{1 - \varepsilon}, \dfrac{-\varepsilon}{1 - \varepsilon} \Bigr)$이다.

(iv) $U = \begin{pmatrix} \varepsilon & 1 \\ 0 & 1 - 1/\varepsilon \end{pmatrix}$로 $A = LU$이고, $\det A^{[1]} = \varepsilon \ne 0$이므로 LU 분해의 (4)에 의해 이것이 하나뿐인 LU 분해이다. $L^{-1} = \begin{pmatrix} 1 & 0 \\ -1/\varepsilon & 1 \end{pmatrix}$이므로 $L$과 $L^{-1}$의 최대 행 합은 모두 $1 + 1/\varepsilon$이다.

**(2).** (i) $H$는 대칭이고 앞 주 소행렬식은 차례로 $1$, $\frac{1}{3} - \frac{1}{4} = \frac{1}{12}$, $\frac{1}{2160}$이므로 [[sylvester-criterion|실베스터 판정법]]의 (2)에 의해 양의 정부호이다. 진술의 행렬을 $H$에 곱하면 $I_3$이다. $H$의 행 합은 $11/6$, $13/12$, $47/60$이고 $H^{-1}$의 성분의 절댓값의 행 합은 $75$, $408$, $390$이다. $\frac{11}{6} \cdot 408 = 748$이다. $H$와 $H^{-1}$이 대칭이므로 유도 행렬 노름의 (4)에 의해 $\operatorname{cond}(H) = \gamma_H \gamma_{H^{-1}} \le 748$이다. 또
$$
\begin{aligned}
\lVert He_1 \rVert^2 &= 1 + \frac{1}{4} + \frac{1}{9} = \frac{49}{36}, \\
\lVert H^{-1}e_2 \rVert^2 &= 36^2 + 192^2 + 180^2 \\
&= 70560 = 84^2 \cdot 10
\end{aligned}
$$
이므로 $\gamma_H \ge \frac{7}{6}$, $\gamma_{H^{-1}} \ge 84\sqrt{10}$이고 $\operatorname{cond}(H) \ge 98\sqrt{10}$이다. $98^2 \cdot 10 = 96040 > 95481 = 309^2$이므로 $309 < \operatorname{cond}(H)$이다.

(ii) $H(1, 1, 1)$은 행 합이므로 $b$이고, $H(0, 6, -18/5) = (3 - \frac{6}{5}, 2 - \frac{9}{10}, \frac{3}{2} - \frac{18}{25}) = \tilde{b}$이다. $\tilde{b} - b = (-\frac{1}{30}, \frac{1}{60}, -\frac{1}{300})$이고 $\frac{1}{30}/\frac{11}{6} = \frac{1}{55}$이다. $\tilde{x} - x = (-1, 5, -\frac{23}{5})$이므로 상대 오차는 $5$이다.

**(3).** $\det A = 168 - 169 = -1$이고 $A^{-1} = \begin{pmatrix} -21 & 13 \\ 13 & -8 \end{pmatrix}$이므로 두 최대 행 합은 모두 $34$이고 $34^2 = 1156$이다. $A(1, 1) = b$이다. $Ay = (35.2 - 14.3, 57.2 - 23.1) = (20.9, 34.1)$이므로 잔차는 $(\frac{1}{10}, -\frac{1}{10})$이다. $y - x = (\frac{17}{5}, -\frac{21}{10})$이므로 상대 오차는 $\frac{17}{5}$이다. 잔차의 노름을 $b$의 노름으로 나눈 수는 $\frac{1}{340}$이고 $\frac{1156}{340} = \frac{17}{5}$이다.
:::

## 예시와 반례

:::example[유효숫자 세 개로 셈한 두 답]
(1)에서 $t = 3$, $m = 4$이면 $\varepsilon = 1/10000$이고 참된 해는 약 $(1.0001, 0.9999)$입니다. 그대로 소거하면 배수는 $10000$이고, 둘째 행에 남는 두 수 $1 - 10000 = -9999$와 $2 - 10000 = -9998$은 유효숫자 세 개로는 둘 다 $-10000$입니다. 그래서 $\hat{x}_2 = 1$, $\hat{x}_1 = (1 - 1)/\varepsilon = 0$입니다. 행을 바꾸면 배수는 $0.0001$이고 $1 - 0.0001$과 $1 - 0.0002$는 둘 다 $1$로 적혀 $(1, 1)$을 얻습니다. 두 셈 모두 한 번 한 번의 상대 오차는 같은 상한 $0.005$ 이하입니다.
:::

:::counterexample[행을 바꾸어도 작아지지 않는 조건수]
부분 피벗은 (1)을 고치지만 (2)와 (3)은 고치지 못합니다. $P$가 두 행을 바꾸는 행렬이고 $A$가 (3)의 행렬이면 $PA = \begin{pmatrix} 13 & 21 \\ 8 & 13 \end{pmatrix}$이고 역행렬은 $A^{-1}P$, 곧 $A^{-1}$의 두 열을 바꾼 행렬입니다. 최대 행 합은 두 행렬에서 그대로이므로 $\operatorname{cond}_{\mathrm{row}}(PA) = 1156$입니다. 최대 행 합으로 잰 조건수는 방정식을 늘어놓는 차례와 상관이 없습니다.
:::

## 확인 질문

:::check[(3)의 $y$가 정확한 해가 되도록 $b$를 바꾸면 $b$는 얼마나 달라지는가?]
$Ay = (20.9, 34.1)$이므로 $b = (21, 34)$의 두 성분을 $1/10$씩 바꾸면 됩니다. 상대적으로 $1/340$입니다. $b$를 그만큼의 오차로 잰 값이라면, $(1, 1)$과 $(4.4, -1.1)$ 가운데 어느 쪽이 맞는지 이 자료로는 가릴 수 없습니다.
:::

:::check[(1)의 (iii)의 $(1, 1)$은 $Ax = b$의 어떤 잔차를 갖는가?]
$A(1, 1) = (1 + \varepsilon, 2)$이므로 잔차는 $(-\varepsilon, 0)$입니다. 한편 (ii)의 $(0, 1)$은 $A(0, 1) = (1, 1)$이므로 잔차가 $(0, 1)$입니다. 둘째 방정식이 $1$만큼 어긋나 있어, 이 경우에는 잔차만 셈해 보아도 답이 틀렸다는 것이 드러납니다.
:::
