---
title: 푸리에 변환의 회로
title_en: A Circuit for the Quantum Fourier Transform
aliases: [QFT circuit, 양자 푸리에 변환 회로, 이진수 읽기, approximate quantum Fourier transform]
kind: theorem
field: quantum-theory
msc: ["81P68", "68Q12"]
level: undergrad
summary: "n 큐비트의 비트열을 이진수로 읽으면 법 2ⁿ 의 양자 푸리에 변환이 기준 기저의 벡터를 한 큐비트 상태벡터 n 개의 텐서곱으로 보낸다는 것을 보인다. 이 식에서 아다마르 게이트 n 개, 제어된 위상 게이트 n(n−1)/2 개, 맞바꿈으로 된 회로를 얻고, 각이 작은 위상 게이트를 뺄 때의 오차도 어림한다."
requires: [quantum-register, quantum-state-vector, joint-register, pauli-and-hadamard-operators, bell-basis, projective-measurement, quantum-circuit, controlled-gates, accumulation-of-gate-errors, quantum-fourier-transform, integers-modulo-n, division-theorem, mathematical-induction, roots-of-unity, periodicity-of-trigonometric-functions, addition-law-of-complex-exponential]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 7, 7.2절, Controlled-phase gates, Circuit implementation of the QFT, Analysis, pp.204–209"
    checked: original
    note: "출처는 한 큐비트 적은 회로에서 다음 회로를 만드는 재귀로 회로를 적고, 맞바꿈까지 세어 게이트가 모두 m² 개라고 센다. p.209 에 맞바꿈을 뒤로 모으면 ⌊m/2⌋ 개면 된다는 말과, 각이 작은 위상 게이트를 빼도 된다는 말이 있다. 이 항목은 맞바꿈을 뒤로 모은 회로를 곱의 식으로 바로 증명하고, 빼는 경우를 (5)의 어림으로 적는다."
  - ref: de-wolf-quantum-computing
    loc: "4.5절 An efficient quantum circuit, pp.32–33; 4장 연습문제 4, p.35"
    checked: original
    note: "(2)의 곱의 식과 (3)의 회로가 있다. 출처는 n = 2, 3 인 경우를 풀어 보인 뒤 일반적인 회로를 설명한다. p.33 은 각이 작은 위상 게이트를 빼면 큐비트마다 log n 정도의 게이트만 남는다고 적고 오차의 계산은 연습문제로 둔다. 그 연습문제가 p.35 의 4 이고, 게이트 O(n log n)개로 오차를 1/n 이하로 하는 것을 여러 단계로 나누어 묻는다. (5)가 같은 어림이다."
  - ref: cleve-quantum-algorithms-revisited
    loc: "4절 Another Look at the Quantum Fourier Transform, pp.8–9"
    checked: original
    note: "식 (4.1)–(4.4)가 (2)의 곱의 식이고, p.9 의 계산이 (3)의 증명과 같은 길이다. 출처는 자리를 거꾸로 하는 일을 그림에 그리지 않고 말로 적는다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/examples/QPE.v:236 QFT_semantics, :494 QFT_w_reverse_semantics"
    checked: original
    note: "맞바꿈이 없는 회로가 기준 기저 벡터를 곱의 꼴로 보낸다는 것과, 맞바꿈까지 넣은 회로가 (1)의 합의 식을 준다는 것을 형식 증명한다. (2)와 (3)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 큐비트와 $\mathbb{Z}_2^n$, $e_x$, 줄임 $ST$, $\mathsf{I}$, 전단사가 주는 $U_\theta$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $\otimes$와 두 큐비트의 맞바꿈 사상 $U_\sigma$는 [[joint-register|합친 레지스터와 텐서곱]], $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\mathsf{CNOT}$은 [[bell-basis|벨 기저]]의 것이다. 자리에 놓은 작용소 $A_J$, 양자 회로와 그 크기, 회로 $c$가 정하는 작용소 $V_c$는 [[quantum-circuit|양자 회로와 게이트]], $C(U)$와 $\mathsf{P}(\alpha)$는 [[controlled-gates|제어 게이트]]의 것이다. $\mathsf{F}_N$은 [[quantum-fourier-transform|양자 푸리에 변환]], 두 작용소가 $\varepsilon$ 안에 있다는 말은 [[accumulation-of-gate-errors|게이트 오차의 누적]], 사영 측정은 [[projective-measurement|사영 측정]]의 것이다.

$n$이 자연수라 하자.

**이진수로 읽기.** $x = x_1x_2 \cdots x_n \in \mathbb{Z}_2^n$에 대하여 $x_l$을 정수 $0$이나 $1$로 읽고
$$
\operatorname{val}(x) = \sum_{l=1}^{n} x_l\, 2^{n-l}
$$
로 둔다. 첫째 자리의 비트가 가장 큰 자릿값 $2^{n-1}$을 갖는다. 함수 $\beta : \mathbb{Z}_2^n \to \mathbb{Z}_{2^n}$을 $\beta(x) = [\operatorname{val}(x)]$로 둔다. 아래 (1)에 의해 $\beta$는 전단사이다.

**$n$ 큐비트의 푸리에 변환.** $\mathbb{C}^{\mathbb{Z}_2^n}$의 작용소 $\mathsf{Q}_n = U_\beta^*\, \mathsf{F}_{2^n}\, U_\beta$를 **$n$ 큐비트의 푸리에 변환**이라 한다.

다음이 성립한다. 아래에서 $x \in \mathbb{Z}_2^n$이다.

1. (이진수로 읽기) $\operatorname{val}$은 $\mathbb{Z}_2^n$에서 $\{0, 1, \dots, 2^n - 1\}$로의 전단사이고 $\beta$는 전단사이다. $\mathsf{Q}_n$은 유니터리 사상이고
   $$
   \begin{aligned}
   &\mathsf{Q}_ne_x \\
   &\quad = \frac{1}{\sqrt{2^n}} \sum_{y \in \mathbb{Z}_2^n} \omega_{2^n}^{\operatorname{val}(x)\operatorname{val}(y)}\, e_y
   \end{aligned}
   $$
   이다. $\mathsf{Q}_1 = \mathsf{H}$이다.
2. (텐서곱으로 쓰기) $l \in \{1, \dots, n\}$에 대하여
   $$
   \begin{aligned}
   &f_l(x) \\
   &\ \ = \tfrac{1}{\sqrt{2}}\Bigl( e_0 + \exp\Bigl( \tfrac{2\pi i \operatorname{val}(x)}{2^l} \Bigr) e_1 \Bigr)
   \end{aligned}
   $$
   로 두면 $\mathsf{Q}_ne_x = f_1(x) \otimes f_2(x) \otimes \cdots \otimes f_n(x)$이다. $f_l(x)$는 $x$의 마지막 $l$개의 비트 $x_{n-l+1}, \dots, x_n$만으로 정해진다. 특히 $0 = 00 \cdots 0$이면
   $$
   \begin{aligned}
   \mathsf{Q}_ne_0 &= \mathsf{H}e_0 \otimes \cdots \otimes \mathsf{H}e_0 \\
   &= \frac{1}{\sqrt{2^n}} \sum_{y \in \mathbb{Z}_2^n} e_y
   \end{aligned}
   $$
   이다.
3. (회로) $p \in \{1, \dots, n\}$에 대하여 $B_p$를 게이트 $\mathsf{H}$를 자리 $(p)$에 놓고, 이어서 $j = p + 1, \dots, n$의 차례로 $C\bigl(\mathsf{P}(2\pi/2^{j-p+1})\bigr)$을 자리 $(j, p)$에 놓는 회로라 하자. $B_1, B_2, \dots, B_n$을 차례로 잇고, 그 뒤에 $1 \le l \le \tfrac{n}{2}$인 정수 $l$마다 $U_\sigma$를 자리 $(l, n + 1 - l)$에 놓은 $n$ 큐비트의 양자 회로를 $c_n$이라 하면
   $$
   V_{c_n} = \mathsf{Q}_n
   $$
   이다. $c_n$의 게이트는 $\mathsf{H}$ $n$개, 제어된 위상 게이트 $\tfrac{n(n-1)}{2}$개, $U_\sigma$ $\lfloor \tfrac{n}{2} \rfloor$개이다.
4. ($\mathsf{CNOT}$과 한 큐비트 게이트, 거꾸로)
   - (i) $\mathsf{CNOT}$과 한 큐비트 게이트로 된 크기가 $3n^2 - 2n + 3\lfloor \tfrac{n}{2} \rfloor$인 회로가 $\mathsf{Q}_n$을 정한다.
   - (ii) $c_n$을 거꾸로 읽고 각 게이트를 수반사상으로 바꾼 회로는 $\mathsf{Q}_n^*$를 정한다. 크기는 $c_n$과 같고, 게이트는 $\mathsf{H}$, $C(\mathsf{P}(-2\pi/2^d))$ 꼴($2 \le d \le n$), $U_\sigma$이다.
5. (각이 작은 게이트를 빼기) $t$가 $1 \le t \le n$인 정수라 하자. $c_n$에서 $d > t$인 $C(\mathsf{P}(2\pi/2^d))$를 모두 뺀 회로를 $c_{n,t}$라 하면, 제어된 위상 게이트는 $\tfrac{(t-1)(2n-t)}{2}$개 남고 $V_{c_{n,t}}$와 $\mathsf{Q}_n$은 $\tfrac{2\pi n}{2^t}$ 안에 있다. 따라서 $n$ 큐비트의 상태벡터 $\psi$에 $V_{c_{n,t}}$를 쓰고 재는 것과 $\mathsf{Q}_n$을 쓰고 같은 사영 측정으로 재는 것은, 어느 사건에서도 확률의 차가 $\tfrac{2\pi n}{2^t}$ 이하이다.
:::

:::english
Registers, $\otimes$, $\mathsf{H}$, the swap operator $U_\sigma$, circuits $c$ with their operators $V_c$, the gates $C(U)$ and $\mathsf{P}(\alpha)$, and $\mathsf{F}_N$ are as in the entries on these notions. "Within $\varepsilon$" is as in the entry on the accumulation of gate errors. Let $n$ be a positive integer.

**Reading in binary.** For $x = x_1 \cdots x_n \in \mathbb{Z}_2^n$ read each $x_l$ as the integer $0$ or $1$ and put $\operatorname{val}(x) = \sum_{l=1}^{n} x_l 2^{n-l}$ and $\beta(x) = [\operatorname{val}(x)] \in \mathbb{Z}_{2^n}$.

**The Fourier transform of $n$ qubits** is $\mathsf{Q}_n = U_\beta^* \mathsf{F}_{2^n} U_\beta$. Let $x \in \mathbb{Z}_2^n$.

1. (Reading in binary) $\operatorname{val}$ is a bijection from $\mathbb{Z}_2^n$ to $\{0, \dots, 2^n - 1\}$ and $\beta$ is a bijection. $\mathsf{Q}_n$ is unitary and $\mathsf{Q}_ne_x = \frac{1}{\sqrt{2^n}} \sum_{y \in \mathbb{Z}_2^n} \omega_{2^n}^{\operatorname{val}(x)\operatorname{val}(y)} e_y$. We have $\mathsf{Q}_1 = \mathsf{H}$.
2. (Tensor product form) With $f_l(x) = \tfrac{1}{\sqrt{2}}\bigl( e_0 + \exp(2\pi i \operatorname{val}(x)/2^l) e_1 \bigr)$ for $1 \le l \le n$, $\mathsf{Q}_ne_x = f_1(x) \otimes \cdots \otimes f_n(x)$. The vector $f_l(x)$ depends only on the last $l$ bits of $x$. In particular $\mathsf{Q}_ne_0 = \mathsf{H}e_0 \otimes \cdots \otimes \mathsf{H}e_0 = \frac{1}{\sqrt{2^n}} \sum_y e_y$.
3. (The circuit) Let $B_p$ be the circuit that places $\mathsf{H}$ at $(p)$ and then, for $j = p + 1, \dots, n$ in this order, $C\bigl(\mathsf{P}(2\pi/2^{j-p+1})\bigr)$ at $(j, p)$. Let $c_n$ be $B_1, \dots, B_n$ in this order followed by $U_\sigma$ at $(l, n + 1 - l)$ for each integer $l$ with $1 \le l \le n/2$. Then $V_{c_n} = \mathsf{Q}_n$. The gates of $c_n$ are $n$ gates $\mathsf{H}$, $n(n-1)/2$ controlled phase gates and $\lfloor n/2 \rfloor$ gates $U_\sigma$.
4. ($\mathsf{CNOT}$ and one-qubit gates; the inverse)
   - (i) A circuit of $\mathsf{CNOT}$ and one-qubit gates of size $3n^2 - 2n + 3\lfloor n/2 \rfloor$ defines $\mathsf{Q}_n$.
   - (ii) Reading $c_n$ backwards and replacing each gate by its adjoint gives a circuit of the same size that defines $\mathsf{Q}_n^*$. Its gates are $\mathsf{H}$, gates $C(\mathsf{P}(-2\pi/2^d))$ with $2 \le d \le n$, and $U_\sigma$.
5. (Omitting small angles) Let $1 \le t \le n$ and let $c_{n,t}$ be $c_n$ with all gates $C(\mathsf{P}(2\pi/2^d))$, $d > t$, removed. Then $(t-1)(2n-t)/2$ controlled phase gates remain and $V_{c_{n,t}}$ and $\mathsf{Q}_n$ are within $2\pi n/2^t$. Hence for every state vector and every projective measurement, the probabilities of any event after $V_{c_{n,t}}$ and after $\mathsf{Q}_n$ differ by at most $2\pi n/2^t$.
:::

## 직관

$\mathsf{Q}_n$의 성분은 $2^n \times 2^n$개입니다. 그런데 $c_n$의 게이트는 $n^2$개를 넘지 않습니다. 까닭은 (2)에 있습니다. $\mathsf{Q}_n$은 기준 기저의 벡터를 얽히지 않은 벡터로 보내므로, 큐비트 하나하나에 알맞은 위상을 만들어 주면 됩니다.

바늘 시계로 말하면 $f_l(x)$는 바늘을 $\tfrac{\operatorname{val}(x)}{2^l}$바퀴 돌린 것입니다. 온 바퀴는 보이지 않으므로 $x$의 앞쪽 $n - l$개의 비트는 $f_l(x)$에 나타나지 않습니다. $f_1(x)$는 마지막 비트에 따라 반 바퀴를 돌거나 돌지 않고, $f_2(x)$는 마지막 두 비트에 따라 반 바퀴와 $\tfrac{1}{4}$바퀴를 더합니다. $\mathsf{H}$가 반 바퀴를 맡고, 제어된 위상 게이트가 나머지를 비트 하나에 하나씩 맡습니다.

회로가 첫째 자리에 만드는 것은 $f_1(x)$가 아니라 $f_n(x)$입니다. 첫째 큐비트에 든 $x_1$이 필요한 곳은 $f_n(x)$뿐이기 때문입니다. 그 자리의 비트를 다 쓰고 나면 덮어써도 됩니다. 그래서 결과가 거꾸로 놓이고, 맞바꿈이 차례를 되돌립니다.

## 증명

:::idea
$2^{-n}\operatorname{val}(y) = \sum_l y_l 2^{-l}$이므로 $\omega_{2^n}^{\operatorname{val}(x)\operatorname{val}(y)}$이 $y$의 비트마다 하나씩인 인자의 곱으로 갈라진다.
:::

:::hint
(3)에서는 $B_1, \dots, B_p$까지 쓴 벡터를 $p$에 대한 귀납법으로 적어 봅시다. $C(\mathsf{P}(\alpha))_{(j, p)}$는 $e_y$에 $\exp(i\alpha\, y_py_j)$를 곱하는 일만 합니다.
:::

:::proof
양자 회로와 게이트를 **Q**, 합친 레지스터와 텐서곱을 **D** 로 줄여 쓴다. $\exp$의 계산에는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]을 쓰고, 정수 $a$에서 $\exp(2\pi ia) = 1$인 것은 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)이다.

**(1)** $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $\operatorname{val}$이 전단사임을 보인다. $n = 1$이면 $\operatorname{val}(x) = x_1$이다. $n \ge 2$이고 $n - 1$에서 맞다고 하자. $x = x'a$($x' \in \mathbb{Z}_2^{n-1}$, $a \in \mathbb{Z}_2$)로 쓰면 $\operatorname{val}(x) = 2\operatorname{val}(x') + a$이다. $0 \le \operatorname{val}(x') \le 2^{n-1} - 1$이므로 $0 \le \operatorname{val}(x) \le 2^n - 1$이다. $0 \le m \le 2^n - 1$인 정수 $m$에 대하여 [[division-theorem|나눗셈 정리]]에 의해 $m = 2q + a$, $a \in \{0, 1\}$인 정수 $q$, $a$가 정확히 한 쌍 있고 $0 \le q \le 2^{n-1} - 1$이다. 귀납 가정에 의해 $\operatorname{val}(x') = q$인 $x'$이 정확히 하나 있으므로 $\operatorname{val}(x) = m$인 $x$도 정확히 하나이다. [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $\beta$도 전단사이다.

$U_\beta$와 $\mathsf{F}_{2^n}$은 정의역과 공역의 차원이 같은 유니터리 사상이므로 $\mathsf{Q}_n$도 그렇다(D 의 (4)의 (ii)). $U_\beta e_x = e_{\beta(x)}$이므로 $\mathsf{F}_{2^n}U_\beta e_x = \tfrac{1}{\sqrt{2^n}}\sum_{k=0}^{2^n-1} \omega_{2^n}^{\operatorname{val}(x)k}e_k$이고, $U_\beta^* = U_{\beta^{-1}}$는 $k = \operatorname{val}(y)$일 때 $e_k$를 $e_y$로 보낸다. 이것이 (1)의 식이다. $n = 1$이면 $\omega_2 = -1$이므로 $\mathsf{Q}_1e_x = \tfrac{1}{\sqrt{2}}(e_0 + (-1)^{x_1}e_1) = \mathsf{H}e_x$이다.

**(2)** D 의 텐서곱의 정의에 의해 $f_1(x) \otimes \cdots \otimes f_n(x)$의 $y$에서의 값은 $l$번째 인자의 $y_l$에서의 값의 곱이다. 그것은
$$
\begin{aligned}
&\prod_{l=1}^{n} \tfrac{1}{\sqrt{2}} \exp\Bigl( \tfrac{2\pi i \operatorname{val}(x)\, y_l}{2^l} \Bigr) \\
&\ \ = \tfrac{1}{\sqrt{2^n}} \exp\Bigl( \tfrac{2\pi i \operatorname{val}(x)}{2^n} \sum_{l=1}^{n} y_l 2^{n-l} \Bigr)
\end{aligned}
$$
이고, 지수 안의 합은 $\operatorname{val}(y)$이다. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 이것은 (1)의 식에서 $e_y$의 계수와 같다.

$\operatorname{val}(x)/2^l = \sum_{j=1}^{n} x_j2^{n-l-j}$에서 $j \le n - l$인 항은 정수이다. 따라서
$$
\begin{aligned}
&\exp\Bigl( \frac{2\pi i \operatorname{val}(x)}{2^l} \Bigr) \\
&\quad = \exp\Bigl( 2\pi i \sum_{j=n-l+1}^{n} x_j2^{n-l-j} \Bigr)
\end{aligned}
$$
이고, 이것은 마지막 $l$개의 비트만으로 정해진다. 이 식을 **(끝자리)** 라 한다. $x = 0$이면 $f_l(0) = \tfrac{1}{\sqrt{2}}(e_0 + e_1) = \mathsf{H}e_0$이고, 마지막 식은 (1)에 $\operatorname{val}(0) = 0$을 넣은 것이다.

**(3)** $g_p = f_{n+1-p}(x)$로 둔다. (끝자리)에서 $l = n + 1 - p$로 두면
$$
\begin{aligned}
g_p = \tfrac{1}{\sqrt{2}}\Bigl( &e_0 \\
&+ \exp\Bigl( 2\pi i \sum_{j=p}^{n} \tfrac{x_j}{2^{j-p+1}} \Bigr) e_1 \Bigr)
\end{aligned}
$$
이다. $0 \le p \le n$인 정수 $p$에 대하여, $B_1, \dots, B_p$를 이은 회로가 정하는 작용소가 $e_x$를
$$
g_1 \otimes \cdots \otimes g_p \otimes e_{x_{p+1}} \otimes \cdots \otimes e_{x_n}
$$
으로 보낸다는 것을 $p$에 대한 귀납법으로 보인다. $p = 0$이면 빈 회로이고 D 의 (7)의 (i)이다. $p \ge 1$이고 $p - 1$에서 맞다고 하자. Q 의 (2)의 (ii)와 D 의 (7)의 (ii)에 의해 $\mathsf{H}_{(p)}$는 $p$번째 인자만 $\mathsf{H}e_{x_p} = \tfrac{1}{\sqrt{2}}(e_0 + \exp(2\pi i\, x_p/2)\,e_1)$로 바꾼다. $j > p$이고 $\alpha$가 실수일 때, 제어 게이트의 (1)과 Q 의 (1)의 (i)에 의해 모든 $y \in \mathbb{Z}_2^n$에서
$$
\begin{aligned}
&C(\mathsf{P}(\alpha))_{(j, p)}\, e_y \\
&\quad = \exp(i\alpha\, y_py_j)\, e_y
\end{aligned}
$$
이다. 지금의 벡터는 $j$번째 인자가 $e_{x_j}$이므로 $y_j = x_j$인 $e_y$들의 일차결합이다. 따라서 이 게이트는 $p$번째 인자의 $e_1$의 계수에 $\exp(i\alpha x_j)$를 곱하고 나머지 인자를 그대로 둔다. $j = p + 1, \dots, n$에서 $\alpha = 2\pi/2^{j-p+1}$을 차례로 쓰면 $e_1$의 계수의 지수에 $2\pi i\, x_j/2^{j-p+1}$이 더해지고, $p$번째 인자는 $g_p$가 된다.

$p = n$이면 결과는 $g_1 \otimes \cdots \otimes g_n = f_n(x) \otimes \cdots \otimes f_1(x)$이다. Q 의 (1)의 (i)에 의해 $(U_\sigma)_{(l, n+1-l)}$은 $e_y$를 $y$의 $l$번째와 $n + 1 - l$번째 비트를 맞바꾼 것으로 보낸다. $1 \le l \le \tfrac{n}{2}$인 모든 $l$에서 쓰면 $e_y$는 $y_n \cdots y_2y_1$의 벡터로 간다($n$이 홀수이면 가운데 비트는 제자리이다). D 의 (6)의 (ii)에 의해 이 작용소는 $f_n(x) \otimes \cdots \otimes f_1(x)$를 $f_1(x) \otimes \cdots \otimes f_n(x)$로 보낸다. (2)에 의해 이것은 $\mathsf{Q}_ne_x$이고, 모든 $x$에서 그러므로 $V_{c_n} = \mathsf{Q}_n$이다.

$B_p$에는 제어된 위상 게이트가 $n - p$개 있고 $\sum_{p=1}^{n} (n - p) = \tfrac{n(n-1)}{2}$이다.

**(4)** (i) 제어 게이트의 (5)에 의해 제어된 위상 게이트 하나는 $\mathsf{CNOT}$과 한 큐비트 게이트로 된 크기 $6$의 회로로, 같은 항목의 (3)의 (iv)에 의해 $U_\sigma$ 하나는 $\mathsf{CNOT}$ $3$개로 바꿀 수 있다. Q 의 (6)의 (iv)에 의해 크기가 $n + 6 \cdot \tfrac{n(n-1)}{2} + 3\lfloor \tfrac{n}{2} \rfloor = 3n^2 - 2n + 3\lfloor \tfrac{n}{2} \rfloor$인 회로가 $\mathsf{Q}_n$을 정한다.

(ii) Q 의 (6)의 (ii)이다. 파울리 작용소와 아다마르 작용소의 (1)에 의해 $\mathsf{H}^* = \mathsf{H}$이고, 제어 게이트의 (2)의 (i)에 의해 $C(\mathsf{P}(\alpha))^* = C(\mathsf{P}(\alpha)^*) = C(\mathsf{P}(-\alpha))$이며, D 의 (6)의 (i)에 의해 $U_\sigma^* = U_\sigma$이다.

**(5)** $c_n$에서 각이 $2\pi/2^d$인 게이트는 $j - p + 1 = d$인 쌍 $(p, j)$마다 하나이므로 $2 \le d \le n$에서 $n - d + 1$개이다. 따라서 $d \le t$인 것은 $\sum_{d=2}^{t} (n - d + 1) = \tfrac{(t-1)(2n-t)}{2}$개이다($t = 1$이면 $0$개이다).

$d > t$인 게이트를 빼는 대신 $\mathsf{I}$로 바꾸어도 정하는 작용소는 같다($\mathsf{I}_J = \mathsf{I}$, Q 의 (1)의 (ii)). $\mathsf{I} = C(\mathsf{P}(0))$이므로 게이트 오차의 누적의 (6)과 (3)에 의해 $C(\mathsf{P}(2\pi/2^d))$와 $\mathsf{I}$는 $2\pi/2^d$ 안에 있다. 다른 게이트는 바뀌지 않았으므로 같은 항목의 (4)에서 $\lambda$들을 모두 $1$로 두면 $V_{c_n}$과 $V_{c_{n,t}}$는
$$
\begin{aligned}
&\sum_{d=t+1}^{n} (n - d + 1)\, \frac{2\pi}{2^d} \\
&\quad \le 2\pi n \sum_{d=t+1}^{n} \Bigl( \frac{1}{2^{d-1}} - \frac{1}{2^d} \Bigr) \\
&\quad = 2\pi n \Bigl( \frac{1}{2^t} - \frac{1}{2^n} \Bigr) \le \frac{2\pi n}{2^t}
\end{aligned}
$$
안에 있다. $t = n$이면 합은 비어 있고 두 회로가 같다. 마지막 문장은 같은 항목의 (5)이다.
:::

## 예시와 반례

:::example[세 큐비트에서 한 벡터 따라가기]
$n = 3$이고 $x = 110$이면 $\operatorname{val}(x) = 6$입니다. (2)의 세 위상은 $\exp(2\pi i \cdot 3) = 1$, $\exp(3\pi i) = -1$, $\exp(3\pi i/2) = -i$이므로
$$
\begin{aligned}
\mathsf{Q}_3e_{110} = {}&\tfrac{1}{\sqrt{2}}(e_0 + e_1) \otimes \tfrac{1}{\sqrt{2}}(e_0 - e_1) \\
&\otimes \tfrac{1}{\sqrt{2}}(e_0 - ie_1)
\end{aligned}
$$
입니다. 회로에서는 첫째 자리에 $\mathsf{H}$를 쓰면 위상이 $-1$이 되고, 둘째 비트가 $1$이므로 $\mathsf{P}(\pi/2)$가 $i$를 곱해 $-i$가 되며, 셋째 비트는 $0$이라 $\mathsf{P}(\pi/4)$는 쓰이지 않습니다. 첫째 자리에 생긴 것은 셋째 인자이고, 마지막의 맞바꿈이 이것을 셋째 자리로 보냅니다.
:::

:::example[두 큐비트의 회로]
$n = 2$이면 $c_2$는 차례로 자리 $(1)$의 $\mathsf{H}$, 자리 $(2, 1)$의 $C(\mathsf{P}(\pi/2)) = C(\mathsf{S})$, 자리 $(2)$의 $\mathsf{H}$, 자리 $(1, 2)$의 $U_\sigma$입니다. 게이트가 넷이고, (4)의 (i)의 회로는 크기가 $12 - 4 + 3 = 11$입니다.
:::

:::counterexample[맞바꿈을 빠뜨린 경우]
$n = 2$, $x = 10$이면 $\operatorname{val}(x) = 2$이고 $\mathsf{Q}_2e_{10} = \tfrac{1}{2}(e_0 + e_1) \otimes (e_0 - e_1)$입니다. 마지막의 $U_\sigma$를 빼면 $\tfrac{1}{2}(e_0 - e_1) \otimes (e_0 + e_1)$이 나옵니다. 두 벡터는 서로 직교합니다.
:::

:::counterexample[곱인 상태벡터를 늘 곱으로 보내지는 않는다]
(2)는 기준 기저의 벡터에 관한 말입니다. $u = \tfrac{1}{\sqrt{2}}(e_{00} + e_{01}) = e_0 \otimes \mathsf{H}e_0$은 곱이지만 $\omega_4 = i$이므로
$$
\begin{aligned}
\mathsf{Q}_2u = \tfrac{1}{2\sqrt{2}}\bigl( &2e_{00} + (1 + i)e_{01} \\
&+ (1 - i)e_{11} \bigr)
\end{aligned}
$$
입니다. $\mathsf{Q}_2u = v \otimes w$라면 $e_{00}$과 $e_{11}$의 계수의 곱과 $e_{01}$과 $e_{10}$의 계수의 곱이 모두 $v(0)v(1)w(0)w(1)$이어서 같아야 합니다. 그런데 $e_{10}$의 계수는 $0$이고 $e_{00}$, $e_{11}$의 계수는 $0$이 아니므로 $\mathsf{Q}_2u$는 곱이 아닙니다.
:::

## 확인 질문

:::check[$n = 4$이면 $c_4$의 게이트는 몇 개일까요? (4)의 (i)의 회로의 크기는 얼마일까요?]
$\mathsf{H}$ $4$개, 제어된 위상 게이트 $6$개, $U_\sigma$ $2$개로 $12$개입니다. (4)의 (i)의 회로는 크기가 $48 - 8 + 6 = 46$입니다.
:::

:::check[$x$와 $x'$이 마지막 비트만 다르면 $\mathsf{Q}_ne_x$와 $\mathsf{Q}_ne_{x'}$의 첫째 인자는 어떤 사이일까요?]
$f_1$은 마지막 비트만으로 정해지고 위상은 $(-1)^{x_n}$입니다. 두 인자는 $\tfrac{1}{\sqrt{2}}(e_0 + e_1)$과 $\tfrac{1}{\sqrt{2}}(e_0 - e_1)$이므로 서로 직교합니다.
:::
