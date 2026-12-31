---
title: 한켈 행렬의 계수와 실현
title_en: Hankel Rank and Realizability
aliases: [블록 한켈 행렬, 크로네커 정리, Hankel matrix, block Hankel matrix, Kronecker theorem on Hankel matrices, realizability criterion]
kind: theorem
field: control-theory
msc: ["93B15", "15B05", "93B20"]
level: undergrad
summary: 행렬의 열이 어떤 선형계의 마르코프 매개변수인 것은 그 열로 만든 한켈 행렬들의 계수가 유계인 것, 그리고 열이 선형 점화식을 만족하는 것과 같다. 계수의 최댓값이 최소 실현의 차수이다.
requires: [minimal-realization, impulse-response-and-markov-parameters, transfer-function, cayley-hamilton-theorem, rank-of-transpose-over-a-field, matrix-in-bases-over-a-field, vector-space-over-a-field, degree-of-a-polynomial, finite-sum-of-reals]
proof: full
sources:
  - ref: petreczky-bako-van-schuppen-switched-realization
    loc: "2절, Theorem 2와 Procedure 1, p.4; 5절 Theorem 5와 Procedure 5, pp.12–13; 7절 Theorem 5의 증명, pp.21–22"
    checked: original
    note: "2절의 Theorem 2는 이산시간의 계에서 (1)의 (i)과 (ii)가 같다는 것과 (2)에 해당하고, 그 자리에서는 다른 문헌을 인용하고 증명하지 않는다. Procedure 1은 무한 한켈 행렬의 열공간에서 실현을 만드는 방법을 적는다. 여러 계를 번갈아 쓰는 경우의 Theorem 5는 계가 하나이면 Theorem 2가 되며, 7절에서 형식적 멱급수의 표현에 대한 정리(Theorem 7, 다른 문헌을 인용)로 옮겨 증명한다. 출처는 처음 상태까지 함께 다룬다. 이 항목은 Procedure 1과 같은 만들기를 써서 바로 증명한다."
  - ref: oymak-ozay-lti-identification
    loc: "5절 Definition 5.1, p.7; 5.1절 System Identification Algorithm, p.8"
    checked: original
    note: "유한한 크기의 한켈 행렬을 정하고, 그것이 관측가능성 쪽의 행렬과 제어가능성 쪽의 행렬의 곱이라는 것을 적는다. (2)의 증명에서 쓰는 분해이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$m$, $p$는 자연수이고 $(h_k)_{k \ge 0}$은 $p \times m$ 실행렬의 열이다. 열의 실현과 최소 실현은 [[minimal-realization|최소 실현]]의 것이다.

**한켈 행렬.** $r$, $s$가 자연수일 때, $0 \le i \le r - 1$, $0 \le j \le s - 1$에서 $(i, j)$ 블록이 $h_{i+j}$인 $pr \times ms$ 행렬을
$$
\mathsf{H}_{r,s} =
\begin{pmatrix}
h_0 & h_1 & \cdots & h_{s-1} \\
h_1 & h_2 & \cdots & h_s \\
\vdots & \vdots & & \vdots \\
h_{r-1} & h_r & \cdots & h_{r+s-2}
\end{pmatrix}
$$
로 쓰고 $(h_k)$의 **한켈 행렬**(Hankel matrix)이라 한다.

다음이 성립한다.

1. (실현이 있을 조건) 다음 셋은 서로 같다.
   - (i) $(h_k)$는 실현을 갖는다.
   - (ii) 어떤 수 $\rho$가 있어 모든 자연수 $r$, $s$에서 $\operatorname{rank}\mathsf{H}_{r,s} \le \rho$이다.
   - (iii) 자연수 $d$와 실수 $a_0, \dots, a_{d-1}$이 있어 모든 $k \ge 0$에서
     $$
     \begin{aligned}
     &h_{k+d} + a_{d-1}h_{k+d-1} \\
     &\quad + \cdots + a_0h_k = O
     \end{aligned}
     $$
     이다.
2. (최소 차수) $(h_k)$가 실현을 갖고 $h_k \ne O$인 $k$가 있으면, $(h_k)$의 최소 실현의 차수는 $\operatorname{rank}\mathsf{H}_{r,s}$의 최댓값이다.
3. (점화식과 분모) $(h_k)$가 실현을 갖고 그 실현의 전달함수가 $G$라 하자. $D = X^d + a_{d-1}X^{d-1} + \cdots + a_0$이 $d \ge 1$인 실계수 다항식일 때, (1)의 (iii)의 점화식이 모든 $k \ge 0$에서 성립하는 것은 정확히 $DG$의 모든 성분이 다항식일 때이다. 곧 $G$의 모든 성분을 $D$를 분모로 하여 쓸 수 있을 때이다.
:::

:::english
Let $(h_k)_{k \ge 0}$ be a sequence of real $p \times m$ matrices. For natural numbers $r, s$ let $\mathsf{H}_{r,s}$ be the $pr \times ms$ matrix whose $(i, j)$ block is $h_{i+j}$ for $0 \le i \le r - 1$, $0 \le j \le s - 1$; it is a **Hankel matrix** of $(h_k)$.

1. The following are equivalent: (i) $(h_k)$ has a realization; (ii) the ranks of all $\mathsf{H}_{r,s}$ are bounded by one number; (iii) there are a natural number $d$ and reals $a_0, \dots, a_{d-1}$ with $h_{k+d} + a_{d-1}h_{k+d-1} + \cdots + a_0h_k = O$ for all $k \ge 0$.
2. If $(h_k)$ has a realization and $h_k \ne O$ for some $k$, the order of its minimal realizations is the maximum of $\operatorname{rank}\mathsf{H}_{r,s}$.
3. Let $(h_k)$ have a realization with transfer function $G$, and let $D = X^d + a_{d-1}X^{d-1} + \cdots + a_0$ be a real polynomial with $d \ge 1$. The recurrence in (1)(iii) holds for all $k \ge 0$ if and only if all entries of $DG$ are polynomials, that is, all entries of $G$ can be written with denominator $D$.
:::

## 직관

수열이 유한한 기억으로 만들어지는지를 묻는 문제입니다. 피보나치 수열은 앞의 두 항만 기억하면 끝없이 이어 쓸 수 있습니다. 계승의 수열 $1, 1, 2, 6, 24, \dots$은 고정된 개수의 앞 항에 고정된 수를 곱해 더하는 방법으로는 만들 수 없습니다. 실현의 차수는 필요한 기억의 크기입니다.

한켈 행렬의 $j$번째 블록열은 앞의 $j$개를 버리고 읽은 수열입니다. 서로 다른 시점에서 시작해 본 미래들을 나란히 적은 것입니다. 이 미래들이 유한한 개수의 일차결합으로 모두 적히면, 그 결합의 계수를 상태로 삼으면 됩니다. 한 칸 밀기가 상태의 변화이고, 맨 앞의 항이 출력입니다. 아래 증명은 이 말을 그대로 옮긴 것입니다.

## 증명

:::idea
한켈 행렬의 열을 아래로 끝없이 늘인 열들이 생성하는 벡터공간을 상태공간으로 삼는다. 유한한 부분에서 계수가 최대가 되는 자리를 하나 잡으면, 거기서 고른 열들이 이 공간의 기저가 된다.
:::

:::hint
계수가 최대인 $\mathsf{H}_{r,s}$에서 일차독립인 열을 고르십시오. 행을 더 늘려도 다른 열은 이 열들의 일차결합이고, 그 계수는 바뀌지 않습니다.
:::

:::proof
**(i)이면 (iii).** $(A, B, C)$가 실현이고 $A$의 특성다항식이 $p_A = X^n + a_{n-1}X^{n-1} + \cdots + a_0$이면 [[cayley-hamilton-theorem|케일리–해밀턴 정리]]에 의해 $A^n + a_{n-1}A^{n-1} + \cdots + a_0I_n = O$이다. 앞에 $CA^k$, 뒤에 $B$를 곱하면 $d = n$인 점화식이다.

**(iii)이면 (ii).** 점화식에 의해 $\mathsf{H}_{r,s}$의 $j \ge d$번째 블록열은 바로 앞의 $d$개 블록열의 일차결합이다. 따라서 모든 열은 처음 $d$개 블록열의 열의 일차결합이고 $\operatorname{rank}\mathsf{H}_{r,s} \le dm$이다.

**(ii)이면 (i): 1단계, 공간.** 모든 $h_k$가 $O$이면 $n = 1$이고 $A$, $B$, $C$가 영행렬인 계가 실현이다. 이제 $h_k \ne O$인 $k$가 있다고 하자. $\mathbb{R}^p$의 원소의 열 $(x_i)_{i \ge 0}$ 전체의 벡터공간을 $V$라 한다. $k \ge 0$, $1 \le j \le m$일 때
$$
c_{k,j} = (h_{i+k}e_j)_{i \ge 0} \in V
$$
로 두고, 이들 모두가 생성하는 $V$의 부분공간을 $E$라 하자. $c_{k,j}$의 처음 $r$개 항을 쌓은 것이 $s > k$인 $\mathsf{H}_{r,s}$의 $k$번째 블록열의 $j$번째 열이다.

**2단계, 기저.** 계수의 최댓값을 $\rho$라 하고 $\operatorname{rank}\mathsf{H}_{r,s} = \rho$인 $r$, $s$를 잡는다. $\rho \ge 1$이다. $\mathsf{H}_{r,s}$에서 일차독립인 열 $\rho$개를 고르고, 그것에 해당하는 $V$의 원소를 $f_1, \dots, f_\rho$라 하자. 처음 $r$개 항만 보아도 일차독립이므로 $f_1, \dots, f_\rho$는 일차독립이다.

$c = c_{k,j}$가 임의로 주어졌다고 하자. $R \ge r$이고 $S > k$, $S \ge s$이면 $\operatorname{rank}\mathsf{H}_{R,S} \le \rho$이다. 처음 $R$개 항만 남긴 $f_1, \dots, f_\rho$는 $\mathsf{H}_{R,S}$의 일차독립인 열 $\rho$개이므로, 처음 $R$개 항만 남긴 $c$는 이들의 일차결합이다. 그 계수를 $\alpha_1^{(R)}, \dots, \alpha_\rho^{(R)}$라 하자. 처음 $r$개 항만 남기면 같은 계수로 $R = r$일 때의 등식이 되고, 거기서는 계수가 하나로 정해지므로 $\alpha_l^{(R)} = \alpha_l^{(r)}$이다. 따라서 계수는 $R$에 상관없고 $c = \sum_{l=1}^{\rho}\alpha_l^{(r)}f_l$이다. 그러므로 $f_1, \dots, f_\rho$는 $E$의 기저이고 $\dim E = \rho$이다.

**3단계, 실현.** $x = (x_i)_{i \ge 0}$을 $(x_{i+1})_{i \ge 0}$으로 보내는 선형사상 $\sigma : V \to V$에 대하여 $\sigma c_{k,j} = c_{k+1,j}$이므로 $\sigma(E) \subseteq E$이다. $w \in \mathbb{R}^m$을 $\sum_{j=1}^{m}w_jc_{0,j}$로 보내는 $\beta : \mathbb{R}^m \to E$와, $x$를 $x_0$으로 보내는 $\gamma : E \to \mathbb{R}^p$를 둔다. $\sigma^k\beta e_j = c_{k,j}$이고 $\gamma c_{k,j} = h_ke_j$이므로 $\gamma\sigma^k\beta$는 $h_k$를 곱하는 사상이다. 기저 $f_1, \dots, f_\rho$에 대한 $\sigma|_E$, $\beta$, $\gamma$의 행렬을 $A$, $B$, $C$라 하면([[matrix-in-bases-over-a-field|체 위에서 기저에 대한 행렬]]) $CA^kB = h_k$이다. 곧 $(A, B, C)$는 차수가 $\rho$인 실현이다.

**(2)** (1)에 의해 계수는 유계이고, 위에서 최댓값 $\rho$를 차수로 갖는 실현을 만들었다. $(A, B, C)$가 차수 $n$인 실현이면 $\mathsf{H}_{r,s}$는 $CA^i$를 쌓은 $pr \times n$ 행렬과 $A^jB$를 늘어놓은 $n \times ms$ 행렬의 곱이므로 $\operatorname{rank}\mathsf{H}_{r,s} \le n$이다([[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (2), (5)). 따라서 $\rho \le n$이다.

**(3)** 실현 $(A, B, C)$를 잡고 $a_d = 1$로 둔다. [[impulse-response-and-markov-parameters|충격응답과 마르코프 매개변수]]의 (2)에 $a_K$를 곱해 $K = 0, \dots, d$에 대하여 더하면
$$
\begin{aligned}
DG &= F + G_1, \\
G_1 &= C(XI_n - A)^{-1}D(A)B
\end{aligned}
$$
이고 $F$의 성분은 다항식이다. $G_1$은 $(A, D(A)B, C)$의 전달함수이므로 진분수식이다. $DG$의 성분이 다항식이면 $G_1 = DG - F$의 성분은 다항식이면서 진분수식이므로 $0$이다. 따라서 $DG$의 성분이 다항식인 것은 $G_1 = O$인 것과 같다. 충격응답과 마르코프 매개변수의 (3)을 $(A, D(A)B, C)$와 $(A, O, C)$에 쓰면, $G_1 = O$인 것은 모든 $k \ge 0$에서 $CA^kD(A)B = O$인 것과 같다. $CA^kD(A)B = \sum_{K=0}^{d}a_Kh_{k+K}$이므로 이것이 점화식이다.
:::

## 예시와 반례

:::example[피보나치 수열]
$m = p = 1$이고 $h_0 = h_1 = 1$, $h_{k+2} = h_{k+1} + h_k$라 합시다. $\mathsf{H}_{1,1} = \begin{pmatrix} 1 \end{pmatrix}$이고 $\mathsf{H}_{2,2} = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$의 행렬식은 $1$이므로 계수는 $2$입니다. 셋째 열부터는 앞의 두 열의 합이므로 계수는 $2$를 넘지 않습니다. (2)에 의해 최소 실현의 차수는 $2$입니다. (3)에 의해 전달함수의 분모로 $X^2 - X - 1$을 쓸 수 있고, 실제로
$$
G = \frac{X}{X^2 - X - 1}
$$
입니다.
:::

:::counterexample[실현이 없는 수열]
$h_k = k!$은 실현을 갖지 않습니다. (1)의 (iii)이 성립한다고 하고 양변을 $(k + d)!$로 나누면
$$
\begin{aligned}
&1 + a_{d-1}\frac{(k + d - 1)!}{(k + d)!} \\
&\quad + \cdots + a_0\frac{k!}{(k + d)!} = 0
\end{aligned}
$$
입니다. $k$가 커지면 첫 항을 뺀 나머지가 모두 $0$으로 가므로 모순입니다. (1)에 의해 한켈 행렬의 계수는 유계가 아닙니다.
:::

## 확인 질문

:::check[$h_0 = 1$이고 $k \ge 1$에서 $h_k = 0$이면 최소 실현의 차수는 얼마인가?]
$\mathsf{H}_{r,s}$는 왼쪽 위 성분만 $1$이므로 계수가 언제나 $1$이고 차수는 $1$입니다. $(0, 1, 1)$이 최소 실현이고 전달함수는 $1/X$입니다.
:::

:::check[$h_0 = 0$, $h_1 = 1$이고 $k \ge 2$에서 $h_k = 0$이면 $\mathsf{H}_{1,1}$의 계수만 보고 차수를 말할 수 있는가?]
없습니다. $\mathsf{H}_{1,1} = \begin{pmatrix} 0 \end{pmatrix}$의 계수는 $0$이지만 $\mathsf{H}_{2,2} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$의 계수는 $2$입니다. 최소 실현의 차수는 $2$이고 전달함수는 $1/X^2$입니다.
:::
