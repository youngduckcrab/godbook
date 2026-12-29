---
title: 그로버 알고리즘
title_en: Grover's algorithm
aliases: [그로버 탐색, 그로버 검색 알고리즘, 양자 탐색, 양자 검색, 그로버 반복, "Grover's algorithm", quantum search, Grover iteration]
kind: theorem
field: quantum-theory
msc: ["81P68", "68Q12"]
level: undergrad
summary: "값이 1 인 점을 찾는 양자 알고리즘에서 k 번 물은 뒤의 상태벡터와 성공 확률을 정확히 계산합니다. 점이 N 개이고 해가 M 개이면 (π/4)√(N/M) 번 이하로 물어 확률 1−M/N 이상으로 해를 얻습니다. 물음의 수를 정하는 데 M 이 필요합니다."
requires: [quantum-query-algorithm, hadamard-transform-on-qubits, quantum-register, quantum-state-vector, rank-one-operators, unitary-map, complex-adjoint-map, joint-register, partial-measurement-of-a-joint-register, pauli-and-hadamard-operators, cosine-and-sine, definition-of-pi, unit-circle-parametrization, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, derivatives-of-cosine-and-sine, floor-function, mathematical-induction]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 8, 8.2 Description of Grover's algorithm, pp.234–238; 8.3 Analysis, pp.238–245; 8.4 Choosing the number of iterations, pp.245–252"
    checked: original
    note: "pp.238–245 가 (2)의 회전이다. 출처는 점의 집합을 비트열 전체로 두고, 회전 행렬의 거듭제곱으로 계산한다. p.246 이 물음의 수를 바닥 함수로 정하고, pp.249–250 이 성공 확률이 1 − M/N 이상이고 M/N 이상이라는 것을 증명 없이 적으며, p.250 이 물음의 수의 상한이다. (3)이 이것들을 증명한다. p.247 의 표에 N = 4 이고 해가 하나일 때의 확률 1 이 있고 '네 점 가운데 하나'와 같은 예이다. pp.248–249 는 해의 개수를 모르고 물음의 수를 정하면 확률이 작아지는 예이고, '해가 셋인데 하나인 줄 알 때'와 같은 발상이다. pp.251–252 가 해가 없거나 모든 점이 해인 경우이다."
  - ref: boyer-tight-bounds-quantum-searching
    loc: "2절, 3절, 3.1절, pp.1–3"
    checked: original
    note: "해가 여러 개일 때의 닫힌 식과, 물음의 수를 바닥 함수로 정할 때 실패 확률이 M/N 이하라는 증명, 물음의 수의 상한이 있다. (3)의 증명은 이 논문의 방법과 같다. 출처의 글자 t 가 이 항목의 M 이다. p.2 는 두 배쯤 되풀이하면 성공 확률이 아주 작아진다고도 적으며, '더 많이 물을 때'는 이것과 같은 발상이다. p.3 의 3.1절은 해가 전체의 4분의 1 일 때 한 번의 반복으로 해를 확실히 얻는다는 것이고, (4)와 같은 내용이다."
  - ref: de-wolf-quantum-computing
    loc: "7장, 7.2절, pp.53–56; 7장 연습문제 1, 3, p.59"
    checked: original
    note: "p.55 에 두 번의 반사로 보는 기하 증명, 실패 확률의 상한, 해가 전체의 4분의 1 일 때 한 번으로 확률 1 이 되는 것이 있고, p.56 이 해의 개수를 모를 때를 다루며 되풀이가 지나치면 성공 확률이 다시 줄어든다고 적는다. p.55 의 대수적 증명은 해의 계수와 나머지 계수의 점화식이고, 둘째 확인 질문이 그 첫 단계이다. 연습문제 1 은 네 점 가운데 해가 하나일 때 한 번과 두 번 되풀이한 상태를 구하는 것으로 '네 점 가운데 하나'와 같은 경우이고, 연습문제 3 은 (4)와 같은 내용이다. 이 항목의 증명은 스스로 쓴 것이다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/Grover.v:748, loop_body_action_on_unif_superpos; 880, grover_correct"
    checked: original
    note: "880행이 (2)의 성공 확률의 형식 증명이다. 큐비트가 둘 이상이고 해와 해가 아닌 점이 모두 있는 경우를 다룬다. 뒤이은 물음의 수에 관한 말은 출처에 증명이 없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
물음 작용소 $O_f$, 위상 물음 $S_f$, $h_1 = \mathsf{H}e_1$, $T$번 묻는 양자 알고리즘과 끝 상태벡터는 [[quantum-query-algorithm|물음 알고리즘]]의 것이고, $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], 레지스터, $e_x$, 작용소, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], 유니터리 사상은 [[unitary-map|유니터리 사상]], 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 것이다. $\cos$, $\sin$과 값의 거듭제곱의 괄호는 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]], $\lfloor \cdot \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

$X$는 원소가 $N$개인 레지스터이고 $f : X \to \mathbb{Z}_2$이다. $N$은 $2$의 거듭제곱이 아니어도 된다. $f(x) = 1$인 $x$를 $f$의 **해**라 하고, 해의 개수를 $M$이라 한다. $0 \le M \le N$이다.
$$
\begin{aligned}
u &= \tfrac{1}{\sqrt{N}} \sum_{x \in X} e_x, \\
G_f &= (2uu^* - \mathsf{I})\,S_f
\end{aligned}
$$
로 두고 $G_f$를 $f$의 **그로버 반복**(Grover iteration)이라 한다. $\theta$는 $0 \le \theta \le \pi/2$이고
$$
\begin{aligned}
\sin\theta &= \sqrt{M/N}, \\
\cos\theta &= \sqrt{1 - M/N}
\end{aligned}
$$
인 실수이다. 이런 $\theta$는 정확히 하나 있다. $1 \le M$이면 $a_1$을 $M^{-1/2}$에 해들의 $e_x$의 합을 곱한 것, $M < N$이면 $a_0$을 $(N - M)^{-1/2}$에 해가 아닌 점들의 $e_x$의 합을 곱한 것이라 한다. $M = 0$이면 $a_1 = 0$, $M = N$이면 $a_0 = 0$으로 둔다.

**그로버 알고리즘.** $k \ge 0$이 정수일 때, $X \times \mathbb{Z}_2$에서 상태벡터 $u \otimes h_1$로 시작하여 "$O_f$를 쓰고 $(2uu^* - \mathsf{I}) \otimes \mathsf{I}$를 쓰는 것"을 $k$번 되풀이한 뒤 $X$를 기준 측정으로 재는 것을 **반복이 $k$번인 그로버 알고리즘**이라 한다. 결과가 $f$의 해일 확률을 **성공 확률**이라 한다.

다음이 성립한다.

1. (물음의 수)
   - (i) $2uu^* - \mathsf{I}$는 자기수반인 유니터리 사상이고 $f$에 달려 있지 않다. $X = \mathbb{Z}_2^n$이면 $u = \mathsf{H}^{\otimes n}e_0$이고 $2uu^* - \mathsf{I} = \mathsf{H}^{\otimes n}(2e_0e_0^* - \mathsf{I})\mathsf{H}^{\otimes n}$이다. 여기서 $\mathsf{H}^{\otimes n}$은 [[hadamard-transform-on-qubits|n 큐비트의 아다마르 변환]]이다.
   - (ii) 반복이 $k$번인 그로버 알고리즘은 $k$번 묻는 양자 알고리즘이고, 끝 상태벡터는 $G_f^ku \otimes h_1$이다. 결과가 $x$일 확률은 $|(G_f^ku)(x)|^2$이다.
2. (회전) $u = \cos\theta\, a_0 + \sin\theta\, a_1$이고, 모든 정수 $k \ge 0$에서
   $$
   \begin{aligned}
   G_f^ku = {}&\cos((2k + 1)\theta)\, a_0 \\
   &+ \sin((2k + 1)\theta)\, a_1
   \end{aligned}
   $$
   이다. 성공 확률은 $\bigl(\sin((2k + 1)\theta)\bigr)^2$이고, 해들은 모두 같은 확률로, 해가 아닌 점들도 모두 같은 확률로 나온다. 특히 $M = 0$이면 $G_f^ku = u$이고 $M = N$이면 $G_f^ku = (-1)^ku$이어서, 두 경우에는 $k$가 무엇이든 $X$의 모든 점이 확률 $1/N$로 나온다.
3. (물음의 수를 정하기) $M \ge 1$이고 $k = \lfloor \pi/(4\theta) \rfloor$라 하자.
   - (i) $k \le \tfrac{\pi}{4}\sqrt{N/M}$이다.
   - (ii) 성공 확률은 $1 - M/N$ 이상이다.
   - (iii) $k = 0$인 것은 정확히 $M > N/2$일 때이고, 이때 성공 확률은 $M/N$이다. 따라서 $M \ge 1$이면 언제나 성공 확률은 $\tfrac{1}{2}$ 이상이다.
4. (확률 $1$인 경우) $N = 4M$이고 $M \ge 1$이면 (3)의 $k$는 $1$이고 성공 확률은 $1$이다.

(3)의 $k$는 $M$으로 정해지므로, 이 방법을 쓰려면 $M$을 알아야 한다. $M$을 모를 때의 알고리즘은 이 항목에서 다루지 않는다.
:::

:::english
The query operator $O_f$, the phase query $S_f$, $h_1 = \mathsf{H}e_1$, quantum algorithms making $T$ queries and final state vectors are as in the item on query algorithms; $\mathsf{H}$, registers, $e_x$, operators, $\mathsf{I}$, state vectors, $uv^*$, $\otimes$, unitary maps, adjoints, $\cos$, $\sin$, $\pi$ and the floor $\lfloor \cdot \rfloor$ are as in the items of those names.

Let $X$ be a register with $N$ elements and $f : X \to \mathbb{Z}_2$. The number $N$ need not be a power of $2$. An $x$ with $f(x) = 1$ is called a **solution** of $f$, and the number of solutions is $M$; thus $0 \le M \le N$. Put
$$
\begin{aligned}
u &= \tfrac{1}{\sqrt{N}} \sum_{x \in X} e_x, \\
G_f &= (2uu^* - \mathsf{I})\,S_f
\end{aligned}
$$
and call $G_f$ the **Grover iteration** of $f$. Let $\theta$ be the real number with $0 \le \theta \le \pi/2$ and
$$
\begin{aligned}
\sin\theta &= \sqrt{M/N}, \\
\cos\theta &= \sqrt{1 - M/N} .
\end{aligned}
$$
There is exactly one such $\theta$. If $1 \le M$, let $a_1$ be $M^{-1/2}$ times the sum of $e_x$ over the solutions; if $M < N$, let $a_0$ be $(N - M)^{-1/2}$ times the sum of $e_x$ over the points that are not solutions. If $M = 0$ put $a_1 = 0$, and if $M = N$ put $a_0 = 0$.

**Grover's algorithm.** For an integer $k \ge 0$, **Grover's algorithm with $k$ iterations** starts on $X \times \mathbb{Z}_2$ with the state vector $u \otimes h_1$, repeats $k$ times "apply $O_f$, then apply $(2uu^* - \mathsf{I}) \otimes \mathsf{I}$", and measures $X$ with the standard basis measurement. The probability that the result is a solution of $f$ is called the **success probability**.

The following hold.

1. (Number of queries)
   - (i) $2uu^* - \mathsf{I}$ is a self-adjoint unitary map and does not depend on $f$. If $X = \mathbb{Z}_2^n$, then $u = \mathsf{H}^{\otimes n}e_0$ and $2uu^* - \mathsf{I} = \mathsf{H}^{\otimes n}(2e_0e_0^* - \mathsf{I})\mathsf{H}^{\otimes n}$, where $\mathsf{H}^{\otimes n}$ is the Hadamard transform on $n$ qubits.
   - (ii) Grover's algorithm with $k$ iterations is a quantum algorithm making $k$ queries, and its final state vector is $G_f^ku \otimes h_1$. The probability of the result $x$ is $|(G_f^ku)(x)|^2$.
2. (Rotation) We have $u = \cos\theta\, a_0 + \sin\theta\, a_1$, and for every integer $k \ge 0$
   $$
   \begin{aligned}
   G_f^ku = {}&\cos((2k + 1)\theta)\, a_0 \\
   &+ \sin((2k + 1)\theta)\, a_1 .
   \end{aligned}
   $$
   The success probability is $\bigl(\sin((2k + 1)\theta)\bigr)^2$; all solutions occur with the same probability, and so do all points that are not solutions. In particular, if $M = 0$ then $G_f^ku = u$, and if $M = N$ then $G_f^ku = (-1)^ku$, so in these two cases every point of $X$ occurs with probability $1/N$ for every $k$.
3. (Choosing the number of queries) Let $M \ge 1$ and $k = \lfloor \pi/(4\theta) \rfloor$.
   - (i) $k \le \tfrac{\pi}{4}\sqrt{N/M}$.
   - (ii) The success probability is at least $1 - M/N$.
   - (iii) We have $k = 0$ if and only if $M > N/2$, and then the success probability is $M/N$. Hence for $M \ge 1$ the success probability is always at least $\tfrac{1}{2}$.
4. (Probability $1$) If $N = 4M$ and $M \ge 1$, then the $k$ of (3) is $1$ and the success probability is $1$.

Since the $k$ of (3) is determined by $M$, one has to know $M$ to use this method. Algorithms for unknown $M$ are not treated in this item.
:::

## 직관

해가 하나뿐일 때 한 점을 골라 물으면 $\tfrac{1}{N}$의 확률로 맞습니다. $u$를 바로 재는 것도 똑같습니다. 그로버 알고리즘은 재기 전에 해의 자리의 계수를 조금씩 키웁니다. 위상 물음 $S_f$는 해의 계수의 부호를 바꾸고, $2uu^* - \mathsf{I}$는 모든 계수를 그 평균에 대하여 뒤집습니다. 해가 적으면 해의 계수만 음수가 되어 평균에서 멀어지고, 평균에 대하여 뒤집으면 전보다 커집니다.

상태벡터는 언제나 $a_0$과 $a_1$이 펼치는 평면 안에 있고, 반복할 때마다 $a_1$ 쪽으로 $2\theta$만큼 돕니다. 처음의 각이 $\theta$이므로 $k$번 뒤의 각은 $(2k + 1)\theta$입니다. 목표는 이 각을 $\pi/2$에 가깝게 하는 것이고, $M/N$이 작으면 $\theta$가 $\sqrt{M/N}$쯤이므로 $\sqrt{N/M}$에 비례하는 횟수가 필요합니다.

회전이므로 너무 많이 돌면 목표를 지나칩니다. 더 묻는다고 성공 확률이 언제나 커지는 것이 아니고, 멈출 때를 알려면 $\theta$, 곧 $M$을 알아야 합니다. $M > N/2$이면 처음의 각이 이미 $\pi/4$보다 커서 돌리지 않는 편을 (3)이 고릅니다. 이때는 고르게 한 점을 뽑는 것과 같고, 그것만으로 절반보다 큰 확률로 해를 얻습니다.

나온 $x$가 해인지는 $f(x)$를 한 번 더 물어 확인할 수 있습니다. 여기서 세는 것은 물음의 수입니다. $2uu^* - \mathsf{I}$를 게이트로 만드는 데 드는 크기는 세지 않습니다.

## 증명

:::idea
$a_0$과 $a_1$의 계수가 $\cos\varphi$, $\sin\varphi$인 벡터에 $G_f$를 쓰면 $\varphi$가 $\varphi + 2\theta$로 바뀐다는 것을 덧셈정리로 확인합니다. (3)은 $(2k + 1)\theta$가 $\pi/2$에서 $\theta$보다 멀리 떨어지지 않는다는 것에서 나옵니다.
:::

:::hint
$w = \cos\varphi\, a_0 + \sin\varphi\, a_1$일 때 $\langle S_fw, u \rangle$를 계산해 보세요. 덧셈정리의 한쪽이 나옵니다.
:::

:::hint
$k = \lfloor \pi/(4\theta) \rfloor$이면 $2k\theta$는 $\pi/2 - 2\theta$보다 크고 $\pi/2$ 이하입니다. $(2k + 1)\theta - \pi/2$는 어느 범위에 있습니까?
:::

:::proof
**$\theta$가 하나 있다는 것.** $\sqrt{1 - M/N} + i\sqrt{M/N}$은 절댓값이 $1$이고 실수부와 허수부가 $0$ 이상이므로, [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (3)과 [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 그런 $\theta$가 $[0, \pi/2]$에 정확히 하나 있다.

**(1)의 증명.** (i) $\lVert u \rVert^2 = N \cdot \tfrac{1}{N} = 1$이다. $V = 2uu^* - \mathsf{I}$로 쓰면 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (1)에 의해 $V^* = V$이고, (2)에 의해 $(uu^*)(uu^*) = uu^*$이므로 $V^*V = VV = 4uu^* - 4uu^* + \mathsf{I} = \mathsf{I}$이다. [[unitary-map|유니터리 사상]]의 (5)에 의해 $V$는 유니터리 사상이다. $u$의 정의에 $f$가 없으므로 $V$는 $f$에 달려 있지 않다.

$X = \mathbb{Z}_2^n$이면 아다마르 변환의 (1)에 의해 $\mathsf{H}^{\otimes n}e_0 = u$이다. $\mathsf{H}^{\otimes n}$은 자기수반이고 $\mathsf{H}^{\otimes n}\mathsf{H}^{\otimes n} = \mathsf{I}$이므로, 두 벡터가 정하는 작용소와 직교사영의 (2)에 의해 $\mathsf{H}^{\otimes n}(e_0e_0^*)\mathsf{H}^{\otimes n} = uu^*$이고 진술의 식이 나온다.

(ii) 작업 레지스터의 원소가 하나이고 $v_0 = u \otimes h_1$, $U_0 = \mathsf{I}$, $U_t = V \otimes \mathsf{I}$($1 \le t \le k$)인 양자 알고리즘이다. 이것들은 $f$에 달려 있지 않다. $w \in \mathbb{C}^X$이면 [[quantum-query-algorithm|물음 알고리즘]]의 (2)의 (i)에 의해
$$
\begin{aligned}
(V \otimes \mathsf{I})\,O_f(w \otimes h_1) &= VS_fw \otimes h_1 \\
&= G_fw \otimes h_1
\end{aligned}
$$
이므로 $k$번 뒤의 상태벡터는 $G_f^ku \otimes h_1$이다. $G_f^ku$는 상태벡터이고, [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (1)의 (iii)에 의해 $X$를 재어 $x$가 나올 확률은 $|(G_f^ku)(x)|^2$이다.

**(2)의 증명.** $1 \le M$이면 $\sin\theta\, a_1 = \sqrt{M/N}\, a_1$은 해들의 $N^{-1/2}e_x$의 합이고, $M = 0$이면 $\sin\theta\, a_1 = 0$이다. $\cos\theta\, a_0$도 마찬가지로 해가 아닌 점들의 $N^{-1/2}e_x$의 합이다. 따라서 $u = \cos\theta\, a_0 + \sin\theta\, a_1$이다.

먼저 $1 \le M \le N - 1$이라 하자. $a_0$, $a_1$은 단위벡터이고 서로 직교하며 $S_fa_0 = a_0$, $S_fa_1 = -a_1$이다. $\varphi$가 실수이고 $w = \cos\varphi\, a_0 + \sin\varphi\, a_1$이면 $S_fw = \cos\varphi\, a_0 - \sin\varphi\, a_1$이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해
$$
\begin{aligned}
\langle S_fw, u \rangle &= \cos\varphi\cos\theta - \sin\varphi\sin\theta \\
&= \cos(\varphi + \theta)
\end{aligned}
$$
이다. 그래서 $G_fw = 2\cos(\varphi + \theta)\,u - S_fw$이고 그 $a_0$과 $a_1$의 계수는 각각
$$
\begin{aligned}
&2\cos(\varphi + \theta)\cos\theta - \cos\varphi, \\
&2\cos(\varphi + \theta)\sin\theta + \sin\varphi
\end{aligned}
$$
이다. $\varphi + 2\theta = (\varphi + \theta) + \theta$와 $\varphi = (\varphi + \theta) - \theta$에 덧셈정리의 (1)과 (2)를 쓰면
$$
\begin{aligned}
&\cos(\varphi + 2\theta) + \cos\varphi \\
&\quad = 2\cos(\varphi + \theta)\cos\theta, \\
&\sin(\varphi + 2\theta) - \sin\varphi \\
&\quad = 2\cos(\varphi + \theta)\sin\theta
\end{aligned}
$$
이므로 두 계수는 $\cos(\varphi + 2\theta)$와 $\sin(\varphi + 2\theta)$이다. $k = 0$일 때 $\varphi = \theta$에서 시작하여 [[mathematical-induction|귀납법]]을 쓰면 $G_f^ku$의 식이 나온다.

$M = 0$이면 $\theta = 0$이고 $a_0 = u$, $S_f = \mathsf{I}$이므로 $G_fu = 2u - u = u$이다. 진술의 식의 오른쪽도 $\cos 0\, a_0 = u$이다. $M = N$이면 $\theta = \pi/2$이고 $a_1 = u$, $S_f = -\mathsf{I}$이므로 $G_fu = -2u + u = -u$이고 $G_f^ku = (-1)^ku$이다. $\sin(\pi/2 + k\pi) = (-1)^k$이므로 진술의 식과 같다.

$G_f^ku$의 $x$에서의 값은 $x$가 해이면 $M^{-1/2}\sin((2k+1)\theta)$, 해가 아니면 $(N - M)^{-1/2}\cos((2k+1)\theta)$이다. 앞의 것의 제곱을 해 $M$개에서 더하면 성공 확률은 $\bigl(\sin((2k+1)\theta)\bigr)^2$이다($M = 0$이면 두 쪽 모두 $0$이다). $M = 0$이거나 $M = N$이면 $u$의 모든 값의 절댓값이 $N^{-1/2}$이므로 모든 점이 확률 $1/N$로 나온다.

**(3)의 증명.** $M \ge 1$이므로 $\sin\theta > 0$이고 $\theta > 0$이다.

(i) [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)에 의해 $\sqrt{M/N} = \sin\theta \le \theta$이므로 $k \le \pi/(4\theta) \le \tfrac{\pi}{4}\sqrt{N/M}$이다.

(ii) [[floor-function|바닥 함수]]의 (1)에 의해 $k \le \pi/(4\theta) < k + 1$이고, $2\theta$를 곱하면 $2k\theta \le \pi/2 < 2k\theta + 2\theta$이다. $\delta = (2k + 1)\theta - \pi/2$로 두면 $-\theta < \delta \le \theta$, 곧 $|\delta| \le \theta \le \pi/2$이다. $\pi/2 < 2$이므로 [[definition-of-pi|원주율]]의 (2)의 (i)에 의해 $\cos$는 $[0, \pi/2]$에서 순감소이고, $\cos\delta = \cos|\delta| \ge \cos\theta \ge 0$이다. $\sin(\pi/2 + \delta) = \cos\delta$이므로 성공 확률은
$$
\begin{aligned}
\bigl(\sin((2k + 1)\theta)\bigr)^2 &= (\cos\delta)^2 \\
&\ge (\cos\theta)^2 \\
&= 1 - M/N
\end{aligned}
$$
이다.

(iii) $k = 0$인 것은 정확히 $\pi/(4\theta) < 1$, 곧 $\theta > \pi/4$일 때이다. $\cos$가 $[0, \pi/2]$에서 순감소이고 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1)에 의해 $\cos(\pi/4) = \sqrt{2}/2$이므로, 이것은 정확히 $\sqrt{1 - M/N} < \sqrt{2}/2$, 곧 $M > N/2$일 때이다. 이때 성공 확률은 $(\sin\theta)^2 = M/N > \tfrac{1}{2}$이다. $1 \le M \le N/2$이면 (ii)에 의해 성공 확률은 $1 - M/N \ge \tfrac{1}{2}$이다.

**(4)의 증명.** $M/N = \tfrac{1}{4}$이므로 $\sin\theta = \tfrac{1}{2}$, $\cos\theta = \sqrt{3}/2$이고, 삼각함수의 값과 $\pi$의 어림의 (2)와 $\theta$의 유일성에 의해 $\theta = \pi/6$이다. $\pi/(4\theta) = \tfrac{3}{2}$이므로 $k = 1$이고 성공 확률은 $(\sin(\pi/2))^2 = 1$이다.
:::

## 예시와 반례

:::example[네 점 가운데 하나]
$N = 4$이고 해가 $x_0$ 하나이면 $u$의 값은 모두 $\tfrac{1}{2}$입니다. $S_fu$의 값은 $x_0$에서 $-\tfrac{1}{2}$, 나머지 셋에서 $\tfrac{1}{2}$이고 평균은 $\tfrac{1}{4}$입니다. $2uu^* - \mathsf{I}$는 값 $c$를 $\tfrac{1}{2} - c$로 바꾸므로 $x_0$에서 $1$, 나머지에서 $0$이 됩니다. 한 번 물어 확률 $1$로 해를 얻습니다. $M = 1$이고 $N = 4M$인 (4)의 경우입니다.
:::

:::example[여섯 점 가운데 하나]
$N$이 $2$의 거듭제곱이 아닌 경우입니다. $N = 6$, $M = 1$이면 $\sin\theta = \tfrac{1}{\sqrt{6}}$입니다. (2)와 3배각 공식 $\sin(3\theta) = 3\sin\theta - 4(\sin\theta)^3$에 의해 한 번 물은 뒤의 성공 확률은
$$
\Bigl(\tfrac{3}{\sqrt{6}} - \tfrac{4}{6\sqrt{6}}\Bigr)^2 = \tfrac{49}{54}
$$
입니다. (3)의 $k$도 $1$이고, (ii)가 약속하는 $\tfrac{5}{6}$보다 큽니다.
:::

:::counterexample[해가 셋인데 하나인 줄 알 때]
$N = 4$에서 $M = 1$인 줄 알고 $k = 1$로 정했다고 합시다. 실제로 $M = 3$이면 $\sin\theta = \sqrt{3}/2$, $\theta = \pi/3$이고 $3\theta = \pi$이므로 성공 확률은 $0$입니다. 한 번도 묻지 않고 $u$를 재면 $\tfrac{3}{4}$입니다. $M = 2$이면 $\theta = \pi/4$이고 성공 확률은 $\bigl(\sin(3\pi/4)\bigr)^2 = \tfrac{1}{2}$입니다. $k$를 정하는 데 $M$이 정말로 필요합니다.
:::

:::counterexample[더 많이 물을 때]
$N = 100$, $M = 1$이면 (3)의 $k$는 $7$이고 성공 확률은 $0.99$보다 큽니다. 두 배쯤인 $k = 15$로 하면 각 $(2k + 1)\theta$가 $\pi$에 가까워져서 성공 확률은 $0.002$보다 작습니다. 물음의 수를 늘리면 성공 확률이 오르내립니다.
:::

## 확인 질문

:::check[해가 하나도 없는데 알고리즘을 돌리면 무엇이 나옵니까? 그것을 어떻게 알아챕니까?]
(2)에 의해 $X$의 모든 점이 확률 $\tfrac{1}{N}$씩으로 나옵니다. 나온 점 $x$에서 $f(x)$를 한 번 더 물으면 $0$입니다. 다만 해가 있는데 실패한 경우에도 $f(x) = 0$이므로, 한 번으로는 해가 없다고 단정할 수 없습니다. $M$이 $0$이거나 정해진 수 $M_0 \ge 1$이라는 것을 안다면, (3)의 $k$로 $r$번 되풀이하여 모두 실패할 확률이 해가 있을 때 $2^{-r}$ 이하라는 것을 쓸 수 있습니다.
:::

:::check[$\theta$를 쓰지 않고, 한 번 반복한 뒤 해의 계수가 어떻게 바뀌는지 평균으로 설명해 보세요.]
$S_fu$의 평균을 $c$라 하면 $2uu^* - \mathsf{I}$는 값 $b$를 $2c - b$로 바꿉니다. $S_fu$의 값은 해에서 $-N^{-1/2}$, 나머지에서 $N^{-1/2}$이고 $c = N^{-1/2}(1 - 2M/N)$입니다. 해의 새 계수는 $N^{-1/2}(3 - 4M/N)$입니다. $M/N < \tfrac{1}{2}$이면 이 수는 $N^{-1/2}$보다 큽니다.
:::
