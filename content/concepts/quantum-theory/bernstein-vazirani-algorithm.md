---
title: 번스타인–바지라니 알고리즘
title_en: The Bernstein–Vazirani algorithm
aliases: [번스타인-바지라니 알고리즘, 베른슈타인–바지라니 알고리즘, Bernstein-Vazirani algorithm, Bernstein–Vazirani problem]
kind: theorem
field: quantum-theory
msc: ["81P68", "68Q12"]
level: undergrad
summary: "f(x) = s·x + b 의 꼴인 함수에서 비트열 s 를 한 번 물어 확률 1 로 알아내는 양자 알고리즘입니다. 고전 알고리즘이 T 번 물어 s 를 맞힐 수 있는 확률의 가장 큰 값을 구하고, 결정적 고전 알고리즘에 필요한 물음의 수를 얻습니다."
requires: [quantum-query-algorithm, hadamard-transform-on-qubits, deutsch-jozsa-algorithm, quantum-register, bell-basis, standard-bilinear-form-on-fn, uniform-distribution]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 5, 5.3절의 The Bernstein–Vazirani problem, pp.142–145; Remark on nomenclature, pp.145–146"
    checked: original
    note: "p.143 이 문제를 적고 pp.143–145 가 도이치–조자 회로로 s 를 얻는 계산이다. b = 0 일 때의 (1)과 같은 내용이다. p.145 는 고전 알고리즘에 n 번이 필요하다는 것을 물음 하나가 답의 비트 하나만 준다는 말로 설명하고, 1 이 한 자리에만 있는 비트열을 차례로 물으면 n 번으로 된다고 적는다. pp.145–146 은 알고리즘의 이름에 관한 말이다. '약속에서 벗어난 함수'의 함수는 p.139 에 도이치–조자 문제의 약속을 만족하지 않는 예로 나온다. (2)의 (i)은 답의 열의 개수를 세어 같은 생각을 확률적 알고리즘까지 증명한 것이다."
  - ref: cleve-quantum-algorithms-revisited
    loc: "3절, 식 (3.7), p.7"
    checked: original
    note: "비트 b 를 더한 꼴의 함수에서 같은 회로가 a 를 부호 (−1)^b 와 함께 내놓는다는 것이다. (1)과 같은 내용이고, 출처의 a 가 이 항목의 s 이다. p.7 은 a 가 0 이면 함수가 상수이고 아니면 균형이라고도 적으며, 첫째 확인 질문과 같은 내용이다."
  - ref: de-wolf-quantum-computing
    loc: "2.4.2절 Bernstein-Vazirani, p.19"
    checked: original
    note: "같은 문제와 알고리즘, 고전 알고리즘에 필요한 물음의 수를 적는다. 이 항목의 증명은 스스로 쓴 것이다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/BernsteinVazirani.v:37, bernstein_vazirani_is_correct"
    checked: original
    note: "회로가 확률 1 로 맞는 비트열을 내놓는다는 형식 증명이다. b = 0 일 때의 (1)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
위상 물음 $S_f$, $T$번 묻는 양자 알고리즘과 결정적·확률적 고전 알고리즘, 물음 문제와 약속은 [[quantum-query-algorithm|물음 알고리즘]]의 것이고, 도이치–조자 회로와 $u_f = \mathsf{H}^{\otimes n}S_f\mathsf{H}^{\otimes n}e_0$은 [[deutsch-jozsa-algorithm|도이치–조자 알고리즘]], $\mathsf{H}^{\otimes n}$은 [[hadamard-transform-on-qubits|n 큐비트의 아다마르 변환]], $e_x$와 $\mathbb{Z}_2^n$은 [[quantum-register|레지스터와 상태공간]], $(-1)^c$는 [[bell-basis|벨 상태벡터]]의 것이다. $x \cdot y \in \mathbb{Z}_2$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 것이다.

$n$이 자연수이고 $s \in \mathbb{Z}_2^n$, $b \in \mathbb{Z}_2$일 때 함수 $f_{s, b} : \mathbb{Z}_2^n \to \mathbb{Z}_2$를
$$
f_{s, b}(x) = s \cdot x + b
$$
로 정한다. $f_{s, b} = f_{s', b'}$이면 $s = s'$이고 $b = b'$이다. $s$를 맞는 결과로 하는 두 물음 문제를 생각한다.

- **번스타인–바지라니 문제**(Bernstein–Vazirani problem): 어떤 $s \in \mathbb{Z}_2^n$에서 $f = f_{s, 0}$이라는 약속이 있다.
- **상수항이 있는 번스타인–바지라니 문제**: 어떤 $s \in \mathbb{Z}_2^n$와 $b \in \mathbb{Z}_2$에서 $f = f_{s, b}$라는 약속이 있다.

다음이 성립한다.

1. (한 번의 물음) $f = f_{s, b}$이면 $u_f = (-1)^b e_s$이다. 따라서 도이치–조자 회로로 $y$를 얻으면 확률 $1$로 $y = s$이고, 이것은 한 번 묻는 양자 알고리즘으로 두 문제를 모두 확률 $1$로 푼다.
2. (번스타인–바지라니 문제의 고전 알고리즘)
   - (i) $0 \le T \le n$이고 $0 \le p \le 1$일 때, $T$번 묻는 확률적 고전 알고리즘으로서 번스타인–바지라니 문제를 확률 $p$ 이상으로 푸는 것이 있는 것은 정확히 $p \le 2^{T-n}$일 때이다.
   - (ii) $T \ge 0$일 때, $T$번 묻는 결정적 고전 알고리즘으로서 번스타인–바지라니 문제를 푸는 것이 있는 것은 정확히 $T \ge n$일 때이다.
3. (상수항이 있을 때의 고전 알고리즘)
   - (i) $1 \le T \le n + 1$이고 $0 \le p \le 1$일 때, $T$번 묻는 확률적 고전 알고리즘으로서 상수항이 있는 번스타인–바지라니 문제를 확률 $p$ 이상으로 푸는 것이 있는 것은 정확히 $p \le 2^{T-1-n}$일 때이다.
   - (ii) $T \ge 0$일 때, $T$번 묻는 결정적 고전 알고리즘으로서 상수항이 있는 번스타인–바지라니 문제를 푸는 것이 있는 것은 정확히 $T \ge n + 1$일 때이다.
:::

:::english
Phase queries $S_f$, quantum algorithms and deterministic and randomized classical algorithms making $T$ queries, query problems and promises are as in the item on query algorithms; the Deutsch–Jozsa circuit and $u_f = \mathsf{H}^{\otimes n}S_f\mathsf{H}^{\otimes n}e_0$ are as in the item on the Deutsch–Jozsa algorithm; $\mathsf{H}^{\otimes n}$ is the Hadamard transform on $n$ qubits; $e_x$, $\mathbb{Z}_2^n$ and $(-1)^c$ are as in the items on registers and on Bell state vectors; $x \cdot y \in \mathbb{Z}_2$ is the standard bilinear form.

For a positive integer $n$, $s \in \mathbb{Z}_2^n$ and $b \in \mathbb{Z}_2$, define $f_{s, b} : \mathbb{Z}_2^n \to \mathbb{Z}_2$ by
$$
f_{s, b}(x) = s \cdot x + b .
$$
If $f_{s, b} = f_{s', b'}$, then $s = s'$ and $b = b'$. Consider two query problems in which the correct result is $s$.

- The **Bernstein–Vazirani problem**: the promise is that $f = f_{s, 0}$ for some $s \in \mathbb{Z}_2^n$.
- The **Bernstein–Vazirani problem with a constant term**: the promise is that $f = f_{s, b}$ for some $s \in \mathbb{Z}_2^n$ and $b \in \mathbb{Z}_2$.

The following hold.

1. (One query) If $f = f_{s, b}$, then $u_f = (-1)^b e_s$. Hence, obtaining $y$ from the Deutsch–Jozsa circuit gives $y = s$ with probability $1$, and this is a quantum algorithm making one query that solves both problems with probability $1$.
2. (Classical algorithms for the Bernstein–Vazirani problem)
   - (i) For $0 \le T \le n$ and $0 \le p \le 1$, there is a randomized classical algorithm making $T$ queries that solves the Bernstein–Vazirani problem with probability at least $p$ if and only if $p \le 2^{T-n}$.
   - (ii) For $T \ge 0$, there is a deterministic classical algorithm making $T$ queries that solves the Bernstein–Vazirani problem if and only if $T \ge n$.
3. (Classical algorithms with a constant term)
   - (i) For $1 \le T \le n + 1$ and $0 \le p \le 1$, there is a randomized classical algorithm making $T$ queries that solves the Bernstein–Vazirani problem with a constant term with probability at least $p$ if and only if $p \le 2^{T-1-n}$.
   - (ii) For $T \ge 0$, there is a deterministic classical algorithm making $T$ queries that solves the Bernstein–Vazirani problem with a constant term if and only if $T \ge n + 1$.
:::

## 직관

위상 물음을 쓰면 모든 $x$를 고르게 더한 상태벡터의 $e_x$에 부호 $(-1)^{s \cdot x}$가 붙습니다. 그런데 이것은 바로 $e_s$에 아다마르 변환을 쓴 것입니다. 아다마르 변환은 두 번 쓰면 제자리로 돌아오므로 한 번 더 쓰면 $e_s$가 나옵니다. $b$는 상태벡터 전체에 $(-1)^b$를 곱할 뿐이어서 측정에 나타나지 않습니다.

고전 알고리즘은 물음마다 한 비트의 답을 받습니다. $T$번 물으면 답의 열은 많아야 $2^T$가지이고, 답의 열이 같으면 결과도 같습니다. 그래서 $2^n$개의 $s$ 가운데 맞힐 수 있는 것은 많아야 $2^T$개입니다. 답을 보고 다음 점을 정해도 이 셈은 바뀌지 않습니다. $n$번 물어서 되는 방법은 간단합니다. 한 자리만 $1$인 비트열을 물으면 $s$의 그 자리의 비트가 답으로 나옵니다.

상수항 $b$를 모르면 고전 알고리즘에는 물음이 하나 더 필요합니다. $s$만 답하면 되는데도 $b$의 몫만큼 답이 흐려지기 때문입니다. 양자 알고리즘에서는 $b$가 있어도 한 번이면 됩니다.

## 증명

:::idea
(1)은 $e_s$의 아다마르 변환의 식을 알아보는 것입니다. 고전 알고리즘의 하한은 $s$를 고르게 뽑을 때의 평균을 봅니다. 평균만큼 맞히는 결정적 알고리즘이 있고, 결정적 알고리즘이 맞히는 $s$의 개수는 답의 열의 개수를 넘지 못합니다.
:::

:::hint
결정적 고전 알고리즘 $D$가 $f_{s, 0}$과 $f_{s', 0}$에서 모두 맞고 $s \ne s'$이면 두 함수에 대한 답의 열이 같을 수 있습니까?
:::

:::hint
상수항이 있을 때는 답의 열이 같으면서 $D$가 둘 다 맞히는 쌍 $(s, b)$, $(s', b')$를 보세요. 첫째 물음의 점은 $f$에 달려 있지 않습니다.
:::

:::proof
$i \in \{1, \dots, n\}$일 때 $i$번째 값만 $1$이고 나머지 값이 $0$인 $\mathbb{Z}_2^n$의 원소를 $d_i$로 쓴다. [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (2)의 (i)에 의해 $s \cdot d_i = s_i$이다. 따라서 $f_{s, b}(0) = b$이고 $f_{s, b}(d_i) + f_{s, b}(0) = s_i$이다. 그러므로 $f_{s, b}$가 $s$와 $b$를 정한다. 특히 $f_{s, 0}$은 모두 $2^n$개, $f_{s, b}$는 모두 $2^{n+1}$개이다.

**(1)의 증명.** [[hadamard-transform-on-qubits|n 큐비트의 아다마르 변환]]의 (1)에 의해
$$
\begin{aligned}
S_f\mathsf{H}^{\otimes n}e_0 &= \tfrac{1}{\sqrt{2^n}} \sum_{x \in \mathbb{Z}_2^n} (-1)^{s \cdot x + b} e_x \\
&= (-1)^b\, \mathsf{H}^{\otimes n}e_s
\end{aligned}
$$
이다. 같은 항목의 (2)에 의해 $u_f = (-1)^b\, \mathsf{H}^{\otimes n}\mathsf{H}^{\otimes n}e_s = (-1)^b e_s$이다. [[deutsch-jozsa-algorithm|도이치–조자 알고리즘]]의 (1)의 (i)에 의해 $s$가 나올 확률은 $u_f(s)^2 = 1$이다.

**(2)의 증명.** (i) $R$이 $T$번 묻고 확률 $p$ 이상으로 푼다고 하자. $f_{s, 0}$마다 $2^{-n}$을 주는 확률 질량 함수에 [[quantum-query-algorithm|물음 알고리즘]]의 (5)를 쓰면, $T$번 묻는 결정적 고전 알고리즘 $D$로서 $D(f_{s, 0}) = s$인 $s$가 $2^np$개 이상인 것이 있다. 이런 $s$가 서로 다르면 $D$의 결과가 다르므로 답의 열도 다르다. 물음 알고리즘의 (3)의 (ii)에 의해 답의 열은 많아야 $2^T$개이다. 따라서 $2^np \le 2^T$이다.

거꾸로 $T$번 묻고 확률 $2^{T-n}$으로 푸는 알고리즘을 만든다. $\Omega = \{w \in \mathbb{Z}_2^n : w_1 = \dots = w_T = 0\}$에 [[uniform-distribution|균등 분포]]를 준다. $|\Omega| = 2^{n-T}$이다. $D_w$는 $d_1, \dots, d_T$를 차례로 묻고, 처음 $T$개의 값이 받은 답이고 나머지 값이 $w$의 값인 원소를 결과로 한다. $f = f_{s, 0}$이면 답은 $s_1, \dots, s_T$이므로, $D_w$가 맞는 것은 정확히 $w$의 뒤쪽 $n - T$개의 값이 $s$와 같을 때이다. 그런 $w$는 하나이므로 맞을 확률은 $2^{T-n}$이다.

(ii) $T \ge n$이면 물음 알고리즘의 (3)의 (iii)에 의해 $T = n$인 경우만 보면 되고, 이때 (i)에서 만든 알고리즘은 $\Omega$의 원소가 하나이므로 결정적 고전 알고리즘이며 확률 $1$로 푼다. $T < n$이면 $2^{T-n} < 1$이므로 (i)에 의해 확률 $1$로 푸는 알고리즘이 없다. 문제를 푸는 결정적 고전 알고리즘은 확률 $1$로 푸는 확률적 고전 알고리즘이기도 하다.

**(3)의 증명.** (i) $R$이 $T$번 묻고 확률 $p$ 이상으로 푼다고 하자. $f_{s, b}$마다 $2^{-(n+1)}$을 주는 확률 질량 함수에 물음 알고리즘의 (5)를 쓰면, $T$번 묻는 결정적 고전 알고리즘 $D$로서 $D(f_{s, b}) = s$인 쌍 $(s, b)$가 $2^{n+1}p$개 이상인 것이 있다. 이런 두 쌍 $(s, b)$, $(s', b')$에서 답의 열이 같다고 하자. 결과가 같으므로 $s = s'$이다. $T \ge 1$이고 첫째로 묻는 점 $x_1$은 두 함수에서 같으며 첫째 답도 같으므로 $s \cdot x_1 + b = s \cdot x_1 + b'$, 곧 $b = b'$이다. 그러므로 이런 쌍의 개수는 답의 열의 개수 $2^T$을 넘지 못하고 $2^{n+1}p \le 2^T$이다.

거꾸로 $T$번 묻고 확률 $2^{T-1-n}$으로 푸는 알고리즘을 만든다. (2)의 (i)의 증명에서 $T$를 $T - 1$로 바꾼 $\Omega$와 균등 분포를 쓴다. $D_w$는 $0, d_1, \dots, d_{T-1}$을 차례로 묻는다. $f = f_{s, b}$이면 첫째 답은 $b$이고, 첫째 답을 나머지 답에 더하면 $s_1, \dots, s_{T-1}$이다. 처음 $T - 1$개의 값이 이것이고 나머지 값이 $w$의 값인 원소를 결과로 하면 맞을 확률은 $2^{(T-1)-n}$이다.

(ii) $T \ge n + 1$이면 $T = n + 1$인 경우만 보면 되고, (i)에서 만든 알고리즘이 결정적이며 확률 $1$로 푼다. $1 \le T \le n$이면 $2^{T-1-n} < 1$이므로 (i)에 의해 푸는 것이 없다. $T = 0$이면 결정적 고전 알고리즘의 결과는 모든 $f$에서 같은데, $n \ge 1$이므로 서로 다른 $s$가 있어 풀 수 없다.
:::

## 예시와 반례

:::example[세 비트에서 $s = 101$]
$n = 3$, $s = 101$, $b = 0$이면 $f(x) = x_1 + x_3$입니다. 도이치–조자 회로로 $101$이 확률 $1$로 나옵니다. 고전 알고리즘은 $100$, $010$, $001$을 물어 답 $1, 0, 1$을 받습니다. $T = 2$번만 묻고 셋째 비트를 동전으로 정하면 맞을 확률은 $\tfrac{1}{2} = 2^{2-3}$이고, (2)의 (i)에 의해 다른 방법으로도 모든 $s$에서 이보다 높은 확률로 맞힐 수는 없습니다.
:::

:::example[한 비트이면 도이치 문제]
$n = 1$이면 $\mathbb{Z}_2$에서 $\mathbb{Z}_2$로의 함수 네 개는 모두 $f_{s, b}$의 꼴입니다. $b = f(0)$이고 $s = f(0) + f(1)$입니다. 그래서 상수항이 있는 번스타인–바지라니 문제는 $f(0) + f(1)$을 구하는 문제이고, 도이치 문제와 같습니다. (3)의 (ii)의 $n + 1 = 2$는 [[deutsch-jozsa-algorithm|도이치–조자 알고리즘]]의 (3)의 $2^{n-1} + 1 = 2$와 맞습니다.
:::

:::counterexample[약속에서 벗어난 함수]
$n = 2$이고 $f(x) = x_1x_2$라 합시다. $f$는 $11$에서만 $1$이고, $s \cdot x + b$의 꼴이 아닙니다. 그런 꼴이면 $b = f(00) = 0$, $s_1 = f(10) = 0$, $s_2 = f(01) = 0$이어서 $f(11) = 0$이어야 하기 때문입니다. 도이치–조자 회로에서 $u_f(y)$의 값은 $y = 00, 01, 10$에서 $\tfrac{1}{2}$, $y = 11$에서 $-\tfrac{1}{2}$입니다. 네 비트열이 확률 $\tfrac{1}{4}$씩으로 나오므로 나온 값이 뜻하는 $s$가 없습니다.
:::

## 확인 질문

:::check[$s = 0$이면 이 알고리즘에서 무엇이 나옵니까?]
$0$이 확률 $1$로 나옵니다. 이때 $f$는 늘 $b$인 상수입니다. $s \ne 0$이면 $s$가 나오고 이것은 $0$이 아닙니다. [[deutsch-jozsa-algorithm|도이치–조자 알고리즘]]의 (1)의 (ii)에 의해, $s \ne 0$인 $f_{s, b}$는 균형입니다.
:::

:::check[$s$ 전체가 아니라 첫째 비트 $s_1$만 알면 될 때, $b = 0$이면 고전 알고리즘은 몇 번 물어야 합니까?]
한 번이면 됩니다. $d_1 = 10 \cdots 0$을 물으면 답이 $s_1$입니다. 한 번도 묻지 않으면 결과가 $f$에 달려 있지 않으므로 $s_1 = 0$인 경우와 $s_1 = 1$인 경우를 모두 맞힐 수 없습니다. (2)의 $n$번은 $s$의 비트를 모두 답해야 할 때의 수입니다.
:::
