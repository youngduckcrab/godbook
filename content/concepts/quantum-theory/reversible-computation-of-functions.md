---
title: 함수의 가역 계산
title_en: Reversible Computation of Functions
aliases: [reversible computation, 가역 계산, uncomputation, 되돌리기, garbage, straight-line program, 직선 프로그램, 비트 함수의 작용소, compute-copy-uncompute]
kind: theorem
field: quantum-theory
msc: ["81P68", "68Q12"]
level: undergrad
summary: "비트열 값을 갖는 함수 f 를 유니터리 사상 U_f 로 옮긴다. 비트의 곱과 뒤집기를 차례로 하는 직선 프로그램이 f 를 계산하면, 𝖷, CNOT, 토폴리 게이트의 회로가 작업 큐비트를 되돌려 놓으며 U_f 를 구현한다. 게이트와 작업 큐비트의 개수를 프로그램의 길이로 센다. 모든 f 에 직선 프로그램이 있고, f 가 전단사이면 입력을 값으로 바꾸는 회로도 있다."
requires: [quantum-register, joint-register, pauli-and-hadamard-operators, bell-basis, quantum-circuit, controlled-gates, multiply-controlled-gates, unitary-map, integers-modulo-n, injective-surjective-bijective, inverse-function, recursion-theorem, mathematical-induction]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 6, 6.3 Classical computations on quantum computers, pp.177–184"
    checked: original
    note: "출처는 AND, OR, NOT, FANOUT 게이트의 불 회로를 게이트마다 토폴리, CNOT, NOT 게이트로 옮기고(pp.178–180), 값을 새 큐비트에 베낀 뒤 거꾸로 실행해 작업 큐비트를 되돌린다(pp.181–183). (3)이 같은 방법이다. 출처는 게이트 수를 O(t) 로만 적고, 이 항목은 직선 프로그램의 단계로 개수를 센다. pp.183–184 는 역함수도 계산될 때 입력을 값으로 바꾸는 것이고 (5)와 같은 방법이다. 출처는 맞바꿈 게이트를 쓰고 이 항목은 한쪽이 0 인 것을 써서 CNOT 두 번으로 한다. p.178 은 토폴리 게이트를 AND 함수의 물음 게이트로 볼 수 있다고 적고, 첫째 확인 질문의 뒤쪽 답과 같다. p.179 의 그림 6.9 는 OR 를 계산하는 회로이고 '두 비트 가운데 하나라도 1 인지'가 같은 함수를 다룬다. '중간값을 되돌리지 않은 계산'은 p.181 의 되돌리지 않은 큐비트에 관한 말과 이어진다."
  - ref: de-wolf-quantum-computing
    loc: "2.1.2절, p.14; 2.3절 Quantum parallelism, p.16"
    checked: original
    note: "p.14 는 토폴리 게이트로 고전 계산을 가역으로 할 수 있다고 적는다. p.16 은 함수 f 를 계산하는 고전 알고리즘이 있으면 토폴리 게이트만의 회로로 |z⟩|0⟩ 을 |z⟩|f(z)⟩ 로 보낼 수 있다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 큐비트, $\mathbb{Z}_2^n$, $e_x$, 전단사 $\theta$가 주는 $U_\theta$는 [[quantum-register|레지스터와 상태공간]], $\otimes$와 $\mathbb{Z}_2^m \times \mathbb{Z}_2^n = \mathbb{Z}_2^{m+n}$으로 보는 약속은 [[joint-register|합친 레지스터와 텐서곱]], 유니터리 사상은 [[unitary-map|유니터리 사상]]의 것이다. 양자 회로, 크기, $V_c$, 작업 큐비트를 써서 구현한다는 말은 [[quantum-circuit|양자 회로와 게이트]]의 것이고, $\mathsf{X}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\mathsf{CNOT}$은 [[bell-basis|벨 기저]], 토폴리 게이트 $C^2(\mathsf{X})$는 [[multiply-controlled-gates|여러 큐비트로 제어하는 게이트]]의 것이다. $\mathbb{Z}_2^m$의 덧셈은 성분마다 하는 [[integers-modulo-n|법 2의 정수]]의 덧셈이다. $n$, $m$은 자연수이고, 정수 $h \ge 1$에서 $0 \in \mathbb{Z}_2^h$는 모든 성분이 $0$인 원소이다.

**함수가 정하는 작용소.** $X$가 레지스터이고 $f : X \to \mathbb{Z}_2^m$이 함수이면, $(x, y)$를 $(x, y + f(x))$로 보내는 함수 $X \times \mathbb{Z}_2^m \to X \times \mathbb{Z}_2^m$은 두 번 쓰면 항등함수이므로 전단사이다. 이 전단사가 주는 유니터리 사상을 $U_f$로 쓴다. 곧 모든 $x \in X$, $y \in \mathbb{Z}_2^m$에서
$$
U_f(e_x \otimes e_y) = e_x \otimes e_{y + f(x)}
$$
이다. 이 항목과 이것을 쓰는 곳에서 $U_f$의 첨자가 $\mathbb{Z}_2^m$에 값을 갖는 함수로 주어지면 이 뜻이고, 전단사가 주는 작용소 $U_\theta$와는 다르다. 전단사 $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^n$이 $e_x$를 $e_{f(x)}$로 보내는 유니터리 사상은 이 항목에서 $\Pi_f$로 쓴다.

**직선 프로그램.** 이 항목에서만 쓰는 말이다. $g$가 $0$ 이상인 정수라 하자. 입력이 $n$개이고 출력이 $m$개이며 길이가 $g$인 **직선 프로그램**(straight-line program)은 다음 둘로 이루어진다.

- 단계 $1, \dots, g$. $t$단계는 $i, j \in \{1, \dots, n + t - 1\}$인 **곱하기** $(i, j)$이거나 $i \in \{1, \dots, n + t - 1\}$인 **뒤집기** $(i)$이다. $i = j$여도 된다.
- 출력을 정하는 함수 $o : \{1, \dots, m\} \to \{1, \dots, n + g\}$. 단사가 아니어도 된다.

$x \in \mathbb{Z}_2^n$에서의 **값** $z_1(x), \dots, z_{n+g}(x) \in \mathbb{Z}_2$를 차례로 정한다. $l \le n$이면 $z_l(x) = x_l$이다. $1 \le t \le g$이면 $t$단계가 곱하기 $(i, j)$일 때 $z_{n+t}(x) = z_i(x)z_j(x)$, 뒤집기 $(i)$일 때 $z_{n+t}(x) = z_i(x) + 1$이다. $j$번째 성분이 $z_{o(j)}(x)$인 $\mathbb{Z}_2^m$의 원소를 $f(x)$로 둘 때 이 프로그램이 $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^m$을 **계산한다**고 한다.

다음이 성립한다. (3)–(5)에서 "회로"는 $\mathsf{X}$, $\mathsf{CNOT}$, $C^2(\mathsf{X})$로 된 양자 회로이다.

1. ($U_f$의 성질) $X$가 레지스터이고 $f, f' : X \to \mathbb{Z}_2^m$이면 $U_fU_{f'} = U_{f + f'}$이고, $U_f^* = U_f$, $U_f^2 = \mathsf{I}$이다. 모든 $\psi \in \mathbb{C}^{X \times \mathbb{Z}_2^m}$에서 $(U_f\psi)(x, y) = \psi(x, y + f(x))$이다.
2. (프로그램이 있다) 모든 함수 $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^m$에 대하여, $f$를 계산하는 길이가 $n + (n + m)2^n$ 이하인 직선 프로그램이 있다.
3. (계산하고, 베끼고, 되돌리기) 곱하기 단계가 $p$개, 뒤집기 단계가 $q$개인 직선 프로그램이 $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^m$을 계산하고 $g = p + q$라 하자.
   - (i) $g \ge 1$이면 작업 큐비트 $g$개를 써서 $U_f$를 구현하는 크기가 $2p + 4q + m$인 $n + m + g$ 큐비트의 회로가 있다. 크기는 $4g + m$ 이하이다.
   - (ii) $g = 0$이면 $U_f$를 정하는 크기가 $m$인 $n + m$ 큐비트의 회로가 있다.
4. (모든 함수) 모든 함수 $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^m$에 대하여, 어떤 자연수 개의 작업 큐비트를 써서 $U_f$를 구현하는 회로가 있다.
5. (전단사) $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^n$이 전단사이고 길이가 $g$, $g'$인 직선 프로그램이 각각 $f$와 $f^{-1}$을 계산하며 $h$가 $g$와 $g'$ 가운데 작지 않은 것이라 하자. 그러면 작업 큐비트 $n + h$개를 써서 $\Pi_f$를 구현하는 크기가 $4(g + g' + n)$ 이하인 회로가 있다. 곧 이 회로는 모든 $x \in \mathbb{Z}_2^n$에서 $e_x \otimes e_0$을 $e_{f(x)} \otimes e_0$으로 보낸다.
:::

:::english
Registers, qubits, $\mathbb{Z}_2^n$, $e_x$ and the operator $U_\theta$ of a bijection are as in the entry on registers, $\otimes$ and the identification $\mathbb{Z}_2^m \times \mathbb{Z}_2^n = \mathbb{Z}_2^{m+n}$ as in the entry on joint registers. Circuits, size, $V_c$ and implementing with workspace qubits are as in the entry on quantum circuits; $\mathsf{X}$, $\mathsf{CNOT}$ and the Toffoli gate $C^2(\mathsf{X})$ are as before. Addition in $\mathbb{Z}_2^m$ is componentwise modulo $2$. Let $n$, $m$ be natural numbers.

**The operator of a function.** For a register $X$ and a function $f : X \to \mathbb{Z}_2^m$, the function sending $(x, y)$ to $(x, y + f(x))$ is a bijection of $X \times \mathbb{Z}_2^m$, being its own inverse. The unitary map it gives is written $U_f$: $U_f(e_x \otimes e_y) = e_x \otimes e_{y + f(x)}$. When the subscript is given as a function with values in $\mathbb{Z}_2^m$, this is the meaning, which differs from the operator $U_\theta$ of a bijection. For a bijection $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^n$ the unitary map sending $e_x$ to $e_{f(x)}$ is written $\Pi_f$ in this entry.

**Straight-line programs.** (A term used only in this entry.) Let $g \ge 0$ be an integer. A **straight-line program** with $n$ inputs, $m$ outputs and length $g$ consists of steps $1, \dots, g$, where step $t$ is either a **multiplication** $(i, j)$ with $i, j \in \{1, \dots, n + t - 1\}$ ($i = j$ is allowed) or a **negation** $(i)$ with $i \in \{1, \dots, n + t - 1\}$, and of a function $o : \{1, \dots, m\} \to \{1, \dots, n + g\}$, not necessarily injective. For $x \in \mathbb{Z}_2^n$ the **values** are $z_l(x) = x_l$ for $l \le n$, and $z_{n+t}(x) = z_i(x)z_j(x)$ or $z_{n+t}(x) = z_i(x) + 1$ according to step $t$. The program **computes** the function $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^m$ whose $j$-th component is $z_{o(j)}(x)$.

In (3)–(5) a "circuit" is a quantum circuit of $\mathsf{X}$, $\mathsf{CNOT}$ and $C^2(\mathsf{X})$.

1. (Properties of $U_f$) For $f, f' : X \to \mathbb{Z}_2^m$ we have $U_fU_{f'} = U_{f + f'}$, $U_f^* = U_f$, $U_f^2 = \mathsf{I}$, and $(U_f\psi)(x, y) = \psi(x, y + f(x))$ for all $\psi \in \mathbb{C}^{X \times \mathbb{Z}_2^m}$.
2. (Existence of programs) Every function $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^m$ is computed by a straight-line program of length at most $n + (n + m)2^n$.
3. (Compute, copy, uncompute) Let a straight-line program with $p$ multiplications and $q$ negations compute $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^m$, and put $g = p + q$.
   - (i) If $g \ge 1$, there is a circuit on $n + m + g$ qubits of size $2p + 4q + m$, hence at most $4g + m$, that implements $U_f$ with $g$ workspace qubits.
   - (ii) If $g = 0$, there is a circuit on $n + m$ qubits of size $m$ that defines $U_f$.
4. (All functions) For every function $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^m$ there is a circuit that implements $U_f$ with some natural number of workspace qubits.
5. (Bijections) Let $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^n$ be a bijection, let straight-line programs of lengths $g$ and $g'$ compute $f$ and $f^{-1}$, and let $h$ be the larger of $g$ and $g'$. Then a circuit of size at most $4(g + g' + n)$ implements $\Pi_f$ with $n + h$ workspace qubits; that is, it sends $e_x \otimes e_0$ to $e_{f(x)} \otimes e_0$ for all $x \in \mathbb{Z}_2^n$.
:::

## 직관

요리를 떠올려 봅시다. 재료 $x$로 음식 $f(x)$를 만들면 조리대에 그릇이 어질러집니다. 다음 요리를 하려면 조리대를 치워야 합니다. 양자 회로에서는 버리는 것이 허락되지 않습니다. 유니터리 사상만 쓸 수 있으므로 모든 일을 되돌릴 수 있어야 하기 때문입니다.

방법은 완성된 음식의 사진을 찍어 둔 다음, 조리 과정을 거꾸로 실행하는 것입니다. 계산하면서 중간값을 작업 큐비트에 적고, 답을 다른 큐비트에 베끼고, 계산을 거꾸로 하여 중간값을 모두 지웁니다. 베낀 답은 거꾸로 하는 계산이 건드리지 않으므로 남습니다. 값은 언제나 $0$이나 $1$인 비트이고, 베끼는 일은 $\mathsf{CNOT}$이 기준 기저의 벡터에 하는 일입니다. 아무 상태벡터나 베낀다는 뜻이 아닙니다.

왜 $x$를 그대로 둘까요? $f$가 단사가 아니면 $f(x)$만으로 $x$를 되찾을 수 없어서, $e_x \otimes e_0$을 $e_{f(x)} \otimes e_0$으로 보내는 유니터리 사상이 없습니다. $x$를 남기고 $f(x)$를 더하는 꼴 $U_f$는 어떤 $f$에서나 유니터리 사상입니다. $f$가 전단사이고 역함수도 계산할 수 있으면, (5)처럼 $f(x)$에서 $x$를 다시 계산해 남아 있던 $x$를 지울 수 있습니다.

(2)의 상한은 $2^n$에 비례해 커집니다. 모든 함수를 한 가지 방법으로 다루었기 때문이고, 함수마다 훨씬 짧은 프로그램이 있을 수 있습니다. 그래서 (3)은 개수를 $n$이 아니라 프로그램의 단계 수로 적었습니다.

## 증명

:::idea
프로그램의 단계 하나를 작업 큐비트 하나에 값을 적는 게이트 한두 개로 바꾼다. 적기 전의 작업 큐비트는 $0$이므로 더하는 것이 곧 적는 것이다. 답을 베낀 뒤 같은 게이트를 거꾸로 쓴다.
:::

:::hint
$z z = z$이므로 같은 값을 두 번 곱하는 단계는 베끼기이다. 토폴리 게이트의 두 제어 자리는 달라야 하므로 이 경우는 $\mathsf{CNOT}$으로 한다.
:::

:::hint
(2)에서는 $f_j(x) = 1 + \prod(1 + \delta_a(x))$를 쓴다. 곱은 $f_j(a) = 1$인 $a$에 걸쳐 하고, $\delta_a(x)$는 $x = a$일 때만 $1$이다.
:::

:::proof
**(1)** 기준 기저의 벡터에서 $U_fU_{f'}(e_x \otimes e_y) = e_x \otimes e_{y + f'(x) + f(x)}$이다. $f + f$는 값이 모두 $0$이므로 $U_f^2 = \mathsf{I}$이고, 레지스터와 상태공간의 (4)에 의해 $U_f^* = U_f^{-1} = U_f$이다. 같은 번호의 $(U_\theta u)(y) = u(\theta^{-1}(y))$에서 마지막 식이 나온다.

**(2)** $a \in \mathbb{Z}_2^n$마다 $\delta_a : \mathbb{Z}_2^n \to \mathbb{Z}_2$를 $x = a$이면 $1$, 아니면 $0$인 함수라 하자. $\mathbb{Z}_2$의 원소 $x_l + a_l + 1$은 $x_l = a_l$일 때 $1$이고 아니면 $0$이므로 $\delta_a(x)$는 $x_l + a_l + 1$($1 \le l \le n$)들의 곱이다. 이 인자는 $a_l = 1$이면 $x_l$, $a_l = 0$이면 $x_l + 1$이다. 다음 단계를 차례로 적는다.

- 뒤집기 $(1), \dots, (n)$으로 $x_1 + 1, \dots, x_n + 1$을 얻는다. $n$단계이다.
- $a \in \mathbb{Z}_2^n$마다 곱하기 $n - 1$번으로 $\delta_a(x)$를 얻고 뒤집기 한 번으로 $1 + \delta_a(x)$를 얻는다. $n = 1$이면 $\delta_a(x)$는 이미 있는 값이다. 모두 $n2^n$단계이다.
- $j \in \{1, \dots, m\}$마다 $S_j = \{a \in \mathbb{Z}_2^n : f(a)\text{의 } j\text{번째 성분이 } 1\}$로 둔다. $S_j \ne \emptyset$이면 곱하기 $|S_j| - 1$번으로 $1 + \delta_a(x)$($a \in S_j$)들의 곱을 얻고 뒤집기를 한 번 한다. 곱은 $x \in S_j$이면 인자 하나가 $0$이어서 $0$이고, $x \notin S_j$이면 $1$이므로 얻은 값은 $f(x)$의 $j$번째 성분이다. $|S_j| \le 2^n$단계이다. $S_j = \emptyset$이면 곱하기 한 번으로 $x_1(x_1 + 1) = 0$을 얻는다. $1 \le 2^n$단계이다.

$j$마다 마지막에 얻은 값의 번호를 $o(j)$로 두면 이 프로그램은 $f$를 계산하고 길이는 $n + n2^n + m2^n$ 이하이다.

**(3)** (i) 자리 $1, \dots, n$에 $x$, 자리 $n + 1, \dots, n + m$에 $y$, 그 뒤의 $g$개의 자리에 작업 큐비트를 둔다. $l \in \{1, \dots, n + g\}$에 대하여 값 $z_l$이 놓일 자리를 $r(l)$이라 한다. 곧 $l \le n$이면 $r(l) = l$이고, $1 \le t \le g$이면 $r(n + t) = n + m + t$이다. $r$은 단사이고 그 값은 $n + 1, \dots, n + m$이 아니다.

$t$단계를 다음 게이트로 바꾼다.

- 곱하기 $(i, j)$, $i \ne j$: 자리 $(r(i), r(j), r(n + t))$의 $C^2(\mathsf{X})$.
- 곱하기 $(i, i)$: 자리 $(r(i), r(n + t))$의 $\mathsf{CNOT}$.
- 뒤집기 $(i)$: 자리 $(r(i), r(n + t))$의 $\mathsf{CNOT}$과 이어서 자리 $(r(n + t))$의 $\mathsf{X}$.

$i, j < n + t$이고 $r$이 단사이므로 한 게이트가 쓰는 자리들은 서로 다르다. 이 게이트들을 단계의 차례로 늘어놓은 회로를 $c_1$이라 하자. $x \in \mathbb{Z}_2^n$, $y \in \mathbb{Z}_2^m$을 고정하고, $z^{(t)} \in \mathbb{Z}_2^g$를 처음 $t$개의 성분이 $z_{n+1}(x), \dots, z_{n+t}(x)$이고 나머지가 $0$인 원소라 하자. 처음 $t$단계의 게이트를 쓴 뒤 $e_x \otimes e_y \otimes e_0$이 $e_x \otimes e_y \otimes e_{z^{(t)}}$가 된다는 것을 $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $t = 0$이면 분명하다. $t \ge 1$이면 $t$단계의 게이트를 쓰기 전에 자리 $r(l)$($l < n + t$)의 비트는 $z_l(x)$이고 자리 $r(n + t)$의 비트는 $0$이다. 양자 회로와 게이트의 (1)의 (i)과 여러 큐비트로 제어하는 게이트의 (1)의 (iv)에 의해, 게이트들은 자리 $r(n + t)$의 비트만 바꾸어 각각 $0 + z_i(x)z_j(x)$, $0 + z_i(x) = z_i(x)z_i(x)$, $0 + z_i(x) + 1$로 만든다. 모두 $z_{n+t}(x)$이다. 따라서 모든 $x$, $y$에서
$$
\begin{aligned}
&V_{c_1}(e_x \otimes e_y \otimes e_0) \\
&\quad = e_x \otimes e_y \otimes e_{z(x)}
\end{aligned}
$$
이고, $z(x) = z^{(g)}$는 $y$에 따라 달라지지 않는다.

$c_2$를 $j = 1, \dots, m$의 차례로 자리 $(r(o(j)), n + j)$에 $\mathsf{CNOT}$을 쓰는 회로라 하자. $r(o(j))$는 $n + 1, \dots, n + m$이 아니므로 두 자리는 다르고, 제어하는 자리들의 비트는 $c_2$에서 바뀌지 않는다. $r(o(j))$의 비트가 $z_{o(j)}(x)$이므로 $c_2$는 $e_x \otimes e_y \otimes e_{z(x)}$를 $e_x \otimes e_{y + f(x)} \otimes e_{z(x)}$로 보낸다. $o$가 단사가 아니어도, $o(j) \le n$이어도 그렇다.

$c_1$, $c_2$, $c_1^*$를 차례로 이어 적은 회로를 $c$라 하자. $c_1^*$는 양자 회로와 게이트의 (6)의 (ii)의 거꾸로 읽은 회로이고, $\mathsf{X}$, $\mathsf{CNOT}$, $C^2(\mathsf{X})$의 수반은 자기 자신이므로([[controlled-gates|제어 게이트]]의 (2)의 (i), (3)의 (i)과 여러 큐비트로 제어하는 게이트의 (1)의 (ii)) $c_1^*$의 게이트도 이 셋이다. $V_{c_1^*} = V_{c_1}^{-1}$이고 위의 식은 $y$ 대신 $y + f(x)$를 넣어도 성립하므로
$$
\begin{aligned}
&V_c(e_x \otimes e_y \otimes e_0) \\
&\quad = V_{c_1}^{-1}(e_x \otimes e_{y + f(x)} \otimes e_{z(x)}) \\
&\quad = e_x \otimes e_{y + f(x)} \otimes e_0 \\
&\quad = U_f(e_x \otimes e_y) \otimes e_0
\end{aligned}
$$
이다. 양자 회로와 게이트의 (7)의 (i)에 의해 $c$는 $U_f$를 구현한다. $c_1$의 크기는 $p + 2q$이므로 $c$의 크기는 $2(p + 2q) + m$이고, 이것은 $4(p + q) + m$ 이하이다.

(ii) $g = 0$이면 $f(x)$의 $j$번째 성분은 $x_{o(j)}$이고 $c_2$가 $U_f$를 정한다.

**(4)** (2)의 프로그램에 (3)을 쓴다. (2)의 증명의 프로그램은 $n \ge 1$번의 뒤집기를 하므로 길이가 $1$ 이상이다.

**(5)** 자리 $1, \dots, n$을 $P$, 다음 $n$개를 $Q$, 마지막 $h$개를 $R$이라 하자. $Q$와 $R$이 작업 큐비트이다. $h = 0$이면 $R$은 없고 아래에서 셋째 인자를 뺀다. (3)에 의해, $g \ge 1$이면 $P$, $Q$와 $R$의 처음 $g$개의 자리에 놓은 크기가 $4g + n$ 이하인 회로 $c_3$이 $e_x \otimes e_y \otimes e_0$을 $e_x \otimes e_{y + f(x)} \otimes e_0$으로 보낸다. $g = 0$이면 $P$와 $Q$에 놓은 크기 $n$인 회로가 그렇게 한다. 회로를 이런 자리에 놓는 것은 양자 회로와 게이트의 (6)의 (iii)이다. 마찬가지로 $f^{-1}$의 회로를 $Q$를 입력, $P$를 출력의 자리로 하여 놓은 크기가 $4g' + n$ 이하인 회로 $c_4$는 $e_x \otimes e_w \otimes e_0$을 $e_{x + f^{-1}(w)} \otimes e_w \otimes e_0$으로 보낸다. 따라서 $c_3$ 뒤에 $c_4$를 쓰면
$$
\begin{aligned}
&e_x \otimes e_0 \otimes e_0, \\
&e_x \otimes e_{f(x)} \otimes e_0, \\
&e_{x + x} \otimes e_{f(x)} \otimes e_0 = e_0 \otimes e_{f(x)} \otimes e_0
\end{aligned}
$$
로 옮겨 간다. 이어서 $l = 1, \dots, n$마다 $Q$의 $l$번째 자리로 $P$의 $l$번째 자리를 제어하는 $\mathsf{CNOT}$과 $P$의 $l$번째 자리로 $Q$의 $l$번째 자리를 제어하는 $\mathsf{CNOT}$을 차례로 쓴다. 두 자리의 비트는 $(0, w)$, $(w, w)$, $(w, 0)$으로 바뀐다. 결과는 $e_{f(x)} \otimes e_0 \otimes e_0$이다. 양자 회로와 게이트의 (7)의 (i)에 의해 이 회로는 $\Pi_f$를 구현하고, 크기는 $(4g + n) + (4g' + n) + 2n = 4(g + g' + n)$ 이하이다. $g = g' = 0$이어도 작업 큐비트는 $n \ge 1$개이다.
:::

## 예시와 반례

:::example[두 비트 가운데 하나라도 1 인지]
$f : \mathbb{Z}_2^2 \to \mathbb{Z}_2$가 $x = 00$에서 $0$이고 나머지에서 $1$이라 합시다. $f(x) = 1 + (1 + x_1)(1 + x_2)$이므로 뒤집기 $(1)$, 뒤집기 $(2)$, 곱하기 $(3, 4)$, 뒤집기 $(5)$이고 $o(1) = 6$인 프로그램이 $f$를 계산합니다. $p = 1$, $q = 3$, $m = 1$이므로 (3)의 회로는 크기가 $2 + 12 + 1 = 15$이고 작업 큐비트를 $4$개 씁니다. 더 적은 게이트로도 됩니다. $f(x) = x_1 + x_2 + x_1x_2$이므로 $\mathsf{CNOT}$ 두 개와 토폴리 게이트 하나가 작업 큐비트 없이 $U_f$를 정합니다.
:::

:::example[단계가 없는 프로그램]
$g = 0$이고 $o(1) = 2$, $o(2) = 2$이면 $f(x_1x_2) = x_2x_2$입니다. 회로는 자리 $(2, 3)$과 $(2, 4)$의 $\mathsf{CNOT}$ 둘입니다. 출력 둘이 같은 값이고 그 값이 입력이어도 괜찮습니다.
:::

:::counterexample[단사가 아닌 함수에서 입력을 지울 수 없는 까닭]
$f : \mathbb{Z}_2 \to \mathbb{Z}_2$의 값이 언제나 $0$이면 $e_0 \otimes e_0$과 $e_1 \otimes e_0$을 모두 $e_0 \otimes e_0$으로 보내는 유니터리 사상은 없습니다. 유니터리 사상은 단사이기 때문입니다. $U_f$는 두 벡터를 그대로 두므로 이런 문제가 없습니다.
:::

:::counterexample[중간값을 되돌리지 않은 계산]
$f(x) = x_1x_2$를 계산하는 곱하기 $(1, 2)$ 하나로 된 프로그램에서 $c_1$과 $c_2$만 쓰면 $e_x \otimes e_y \otimes e_0$은 $e_x \otimes e_{y + x_1x_2} \otimes e_{x_1x_2}$가 됩니다. 마지막 큐비트에 $x_1x_2$가 남습니다. $x = 11$이면 마지막 큐비트가 $e_1$이므로 이 회로는 $U_f$를 구현하지 않습니다.
:::

## 확인 질문

:::check[$\mathsf{CNOT}$과 $C^2(\mathsf{X})$는 어떤 함수의 $U_f$일까요?]
$\mathsf{CNOT}$은 $f : \mathbb{Z}_2 \to \mathbb{Z}_2$, $f(a) = a$의 $U_f$이고, $C^2(\mathsf{X})$는 $f : \mathbb{Z}_2^2 \to \mathbb{Z}_2$, $f(a, b) = ab$의 $U_f$입니다.
:::

:::check[$f(x) = x + a$($a \in \mathbb{Z}_2^n$은 고정)일 때 $\Pi_f$를 작업 큐비트 없이 만들 수 있을까요?]
네. $a_l = 1$인 자리마다 $\mathsf{X}$를 한 번씩 쓰면 됩니다. (5)는 모든 전단사에 통하는 방법일 뿐이고, 함수에 따라 더 짧은 회로가 있습니다.
:::
