---
title: 튜링 기계와 부분 재귀 함수
title_en: Turing Machines and Partial Recursive Functions
aliases: [튜링 계산 가능, 튜링 기계의 정지 문제, 테이프를 수로 적기, Turing computable, halting problem for Turing machines]
kind: theorem
field: computer-science
msc: ["68Q04", "03D10", "03D20"]
level: undergrad
proof: full
summary: 수 x 를 1 을 x 개 쓴 단어로 적으면, 튜링 기계가 계산하는 부분함수는 정확히 부분 재귀 함수이다. 한쪽은 계수기 기계의 계수기를 테이프의 1 의 더미로 두어, 다른 쪽은 테이프의 내용을 b 진법의 수 하나로 적어 증명한다. 어떤 입력에서 멈추는지를 재귀 함수로 답할 수 없는 튜링 기계가 있고, 결정가능 집합은 튜링 기계가 결정하는 집합과 같다.
requires: [turing-machine, time-and-space-of-a-turing-machine, building-turing-machines, single-tape-simulation, counter-machine, counter-machines-compute-partial-recursive-functions, partial-functions-of-several-variables, partial-recursive-function, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, bounded-minimization, division-and-primes-are-primitive-recursive, division-theorem, code-of-finite-sequence, decidable-set-and-relation, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Machines/Turing/MultiTape/Halting/Partrec.lean:392 (primrec_step), 462 (primrec_simulate), 623 (primrec_runFor), 648 (partrec_eval), 750 (IsDecidable.computablePred); Halting.lean:167 (halting_problem)"
    checked: original
    note: "(3)은 primrec_simulate 와 primrec_runFor, (2)의 (ii)에서 (i)로 가는 쪽은 partrec_eval, (5)에서 기계로 결정되면 결정가능 집합이라는 쪽은 IsDecidable.computablePred 에 해당한다. primrec_simulate 는 기계의 표도 입력으로 받고, primrec_runFor 와 partrec_eval 은 이 항목처럼 기계를 하나 고정한다. 출처는 테이프를 목록으로 적고, 이 항목은 수 하나로 적는다. 출처의 정지 문제는 기계의 표와 입력의 쌍에 관한 것이고, (4)는 고정한 기계 하나의 입력에 관한 것이다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Das Halteproblem, 01_berechenbarkeit.tex:553–554 (spezielles Halteproblem), 581–582 (allgemeines Halteproblem), 602–603 (auf leerem Band)"
    checked: original
    note: "출처의 세 정지 문제는 모두 기계의 부호를 입력으로 받는다. (4)는 기계 하나를 고정하고 입력을 바꾼다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계, 처음 배치 $I_M$, 멈춘다, $\operatorname{out}$은 [[turing-machine|튜링 기계]]의 것이고, 결정한다는 것은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이며, 프로그램, $V$ 위에서 실행한다는 것과 그 걸음 수는 [[building-turing-machines|튜링 기계 이어 붙이기]]의 것이다. 계수기 기계 $\mathcal{N} = (Q, q_0, h, I)$, 그 배치와 걸음 $\to_{\mathcal{N}}^n$, 결과 부분함수 $\Phi_{\mathcal{N}}$은 [[counter-machine|계수기 기계]]의 것이다. $k$자리 부분함수는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]], 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]], 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다. $0$ 이상인 정수를 수라 한다.

**수를 단어로.** 글자 $1$을 $x$개 쓴 단어를 $1^x$으로 쓰고($1^0 = \varepsilon$), 수 $x$를 단어 $1^x$으로 적는다. 테이프가 $m \ge k$개이고 $1$을 자료 글자로 갖는 기계 $M$이 $k$자리 부분함수 $f$를 **튜링 계산한다**(computes $f$)는 것은 모든 $\vec{x} = \langle x_1, \dots, x_k \rangle$에서 다음이 성립한다는 것이다. $\vec{x} \in \operatorname{dom} f$이면 $M$은 $I_M(1^{x_1}, \dots, 1^{x_k})$에서 멈추고 그때 마지막 테이프에서 읽는 단어가 $1^{f(\vec{x})}$이다. $\vec{x} \notin \operatorname{dom} f$이면 멈추지 않는다.

**테이프를 수로.** $M = (m, \Gamma, Q, q_0, H, \delta)$가 튜링 기계이고 $b$가 $\Gamma$의 원소의 개수라 하자. $\square \ne {\blacktriangleright}$이므로 $b \ge 2$이다. $\nu : \Gamma \to \{0, 1, \dots, b - 1\}$은 $\nu(\square) = 0$인 전단사, $\nu : Q \to \{0, 1, 2, \dots\}$는 단사라 하고 이들을 정해 둔다. $\Gamma$의 글자를 적은 테이프 $\tau$에 대하여, $j \ge J$이면 $\tau(j) = \square$인 $J$를 잡고 $j \ge J$에서 $v_j = 0$, $0 \le j < J$에서 $v_j = v_{j+1} \cdot b + \nu(\tau(j))$로 정한다. $v_0$을 $\operatorname{num}(\tau)$로 쓴다. 곧 칸 $j$의 글자를 $b^j$의 자리의 숫자로 읽은 수이다.

다음이 성립한다.

1. (계수기 기계를 흉내 내기) $\mathcal{N}$이 계수기가 $r$개인 계수기 기계라 하자. 테이프가 $r$개인 프로그램이 있어, $(\{1\}^*)^r$ 위에서 다음 부분함수를 실행한다. $\langle y_1, \dots, y_r \rangle \in \operatorname{dom} \Phi_{\mathcal{N}}$일 때 $(1^{y_1}, \dots, 1^{y_r})$에서 정의되고, $\Phi_{\mathcal{N}}(y_1, \dots, y_r) = \langle z_1, \dots, z_r \rangle$이면 값이 $(1^{z_1}, \dots, 1^{z_r})$이다. $\mathcal{N}$이 멈출 때까지 $n$걸음이 들면 프로그램의 걸음 수는 $n$ 이상 $2n$ 이하이다.
2. (같은 부분함수들) $k \ge 0$이고 $f$가 $k$자리 부분함수라 하자. 다음 둘은 서로 같다.
   - (i) $f$는 부분 재귀 함수이다.
   - (ii) $f$를 튜링 계산하는 튜링 기계가 있다.
3. (배치는 원시 재귀 함수이다) $0 \le k \le m$이고 $1$이 $M$의 자료 글자라 하자. $M$이 $I_M(1^{x_1}, \dots, 1^{x_k})$에서 $t$걸음 뒤에 이르는 배치의 상태를 $q^t$, 테이프를 $\tau_1^t, \dots, \tau_m^t$, 머리의 자리를 $p_1^t, \dots, p_m^t$이라 하자($t$는 번호이다). $1 \le i \le m$일 때 $\langle x_1, \dots, x_k, t \rangle$에서 값이 각각 $\nu(q^t)$, $\operatorname{num}(\tau_i^t)$, $p_i^t$인 $(k+1)$자리 함수들은 원시 재귀 함수이다.
4. (정지 문제) $1$을 자료 글자로 갖는 튜링 기계 $M$ 가운데, $I_M(1^x)$에서 멈추는 수 $x$ 전체의 집합이 결정가능 집합이 아닌 것이 있다. 테이프가 $1$개인 것으로 잡을 수 있다.
5. (결정가능 집합) $B \subseteq \{0, 1, 2, \dots\}$가 결정가능 집합인 것은 정확히, $\{1\}$ 위의 언어 $\{1^x : x \in B\}$를 어떤 함수 $T$에 대하여 $T$ 시간 안에 결정하는 튜링 기계가 있을 때이다.
:::

:::english
Turing machines, initial configurations $I_M$, halting and $\operatorname{out}$ are as in "Turing machine"; deciding is as in "time and space of a Turing machine"; programs, running on $V$ and the number of steps are as in "building Turing machines from parts". Counter machines $\mathcal{N} = (Q, q_0, h, I)$, their configurations and steps $\to_{\mathcal{N}}^n$, and the resulting partial function $\Phi_{\mathcal{N}}$ are as in "counter machine". $k$-place partial functions are as in "composition and primitive recursion of partial functions of several variables"; partial recursive and recursive functions, primitive recursive functions and decidable sets are as in their own items. Integers $\ge 0$ are called numbers.

**Numbers as words.** The word consisting of $x$ letters $1$ is written $1^x$ ($1^0 = \varepsilon$), and a number $x$ is written as the word $1^x$. A machine $M$ with $m \ge k$ tapes having $1$ as a data letter **computes** a $k$-place partial function $f$ if the following holds for all $\vec{x} = \langle x_1, \dots, x_k \rangle$. If $\vec{x} \in \operatorname{dom} f$, then $M$ halts from $I_M(1^{x_1}, \dots, 1^{x_k})$ and the word then read from the last tape is $1^{f(\vec{x})}$. If $\vec{x} \notin \operatorname{dom} f$, it does not halt.

**Tapes as numbers.** Let $M = (m, \Gamma, Q, q_0, H, \delta)$ be a Turing machine and $b$ the number of elements of $\Gamma$. Since $\square \ne {\blacktriangleright}$, $b \ge 2$. Fix a bijection $\nu : \Gamma \to \{0, 1, \dots, b - 1\}$ with $\nu(\square) = 0$ and an injection $\nu : Q \to \{0, 1, 2, \dots\}$. For a tape $\tau$ with letters from $\Gamma$, choose $J$ with $\tau(j) = \square$ for $j \ge J$, and put $v_j = 0$ for $j \ge J$ and $v_j = v_{j+1} \cdot b + \nu(\tau(j))$ for $0 \le j < J$. We write $\operatorname{num}(\tau)$ for $v_0$. That is, the letter in cell $j$ is read as the digit at the place $b^j$.

The following hold.

1. (Simulating counter machines) Let $\mathcal{N}$ be a counter machine with $r$ counters. There is a program with $r$ tapes that runs the following partial function on $(\{1\}^*)^r$. It is defined at $(1^{y_1}, \dots, 1^{y_r})$ when $\langle y_1, \dots, y_r \rangle \in \operatorname{dom} \Phi_{\mathcal{N}}$, and if $\Phi_{\mathcal{N}}(y_1, \dots, y_r) = \langle z_1, \dots, z_r \rangle$, its value is $(1^{z_1}, \dots, 1^{z_r})$. If $\mathcal{N}$ takes $n$ steps to halt, the program takes at least $n$ and at most $2n$ steps.
2. (The same partial functions) Let $k \ge 0$ and let $f$ be a $k$-place partial function. The following two are equivalent.
   - (i) $f$ is a partial recursive function.
   - (ii) There is a Turing machine that computes $f$.
3. (Configurations are primitive recursive) Let $0 \le k \le m$ and let $1$ be a data letter of $M$. Let $q^t$ be the state, $\tau_1^t, \dots, \tau_m^t$ the tapes and $p_1^t, \dots, p_m^t$ the head positions of the configuration that $M$ reaches from $I_M(1^{x_1}, \dots, 1^{x_k})$ after $t$ steps, where $t$ is an index. For $1 \le i \le m$, the $(k+1)$-place functions with the values $\nu(q^t)$, $\operatorname{num}(\tau_i^t)$ and $p_i^t$ at $\langle x_1, \dots, x_k, t \rangle$ are primitive recursive.
4. (Halting problem) Among the Turing machines $M$ having $1$ as a data letter there is one for which the set of all numbers $x$ such that $M$ halts from $I_M(1^x)$ is not a decidable set. It can be chosen with $1$ tape.
5. (Decidable sets) $B \subseteq \{0, 1, 2, \dots\}$ is a decidable set exactly when there are a function $T$ and a Turing machine that decides the language $\{1^x : x \in B\}$ over $\{1\}$ in time $T$.
:::

## 직관

"계산할 수 있다"를 이 사이트는 두 번 정의한 셈입니다. 한 번은 [[partial-recursive-function|부분 재귀 함수]]로, 기본 함수에서 합성과 재귀와 최소화로 만들어 가는 방식이었고, 또 한 번은 테이프 위의 기계로 정의했습니다. 겉모습은 아주 다릅니다. 이 정리는 둘이 똑같은 부분함수들을 정한다고 말합니다.

한쪽은 쉽게 기계로 옮겨집니다. 계수기 기계의 그릇에 든 조약돌 $x$개를 테이프의 $1^x$으로 바꾸면, 하나 넣기는 더미 위에 $1$을 하나 얹는 것이고 하나 빼기는 맨 위를 하나 내리는 것입니다. 부분 재귀 함수를 계수기 기계로 계산하는 방법은 [[counter-machines-compute-partial-recursive-functions|계수기 기계는 부분 재귀 함수를 모두 계산한다]]에 있습니다.

거꾸로 갈 때는 테이프 한 줄을 수 하나로 읽습니다. 글자마다 숫자를 하나씩 주면 테이프는 $b$진법으로 쓴 수입니다. 보통과 달리 낮은 자리가 왼쪽에 있습니다. 칸 $p$의 글자를 읽는 것은 $b^p$으로 나눈 몫을 $b$로 나눈 나머지를 구하는 것이고, 글자를 고치는 것은 $b^p$의 몇 배를 더하고 빼는 것입니다. 그래서 기계의 한 걸음은 나눗셈과 곱셈과 경우 나누기로 된 원시 재귀 함수이고, $t$걸음은 그것을 $t$번 되풀이한 것입니다. 원시 재귀가 아닌 부분은 "언제 멈추는가"를 찾는 최소화 하나뿐입니다.

## 증명

:::idea
(1)은 상태마다 $\operatorname{push}$나 꺼내는 기계를 상자로 두고 명령표를 흐름표로 읽는다. (2)의 (i)에서 (ii)로는 (1)을, (ii)에서 (i)로는 (3)과 최소화를 쓴다. (3)은 테이프를 $b$진법의 수로 적는다.
:::

:::hint
$\operatorname{num}(\tau)$를 $b^p$으로 나눈 몫은 $v_p$이다.
:::

:::hint
$\operatorname{out}(\tau)$의 길이는 칸 $z + 1$의 글자가 $\square$인 가장 작은 $z$이다. 이 $z$는 $\operatorname{num}(\tau)$보다 클 수 없다.
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. "이어 붙이기의 (1)"은 [[building-turing-machines|튜링 기계 이어 붙이기]]의 (1)을 뜻하고 다른 번호도 같다.

**(1)** $q_0 = h$이면 $\Phi_{\mathcal{N}}$은 모든 곳에서 정의되고 값이 그대로이므로 이어 붙이기의 (2)의 $\operatorname{Id}$이다. $q_0 \ne h$라 하자. $q \in Q - \{h\}$마다 상자를 하나 두고 다음과 같이 흐름표를 정한다.
- $I(q) = \operatorname{inc}(i, p)$이면 상자는 $\operatorname{push}_{i, 1}$의 프로그램이고, 멈추면 $p$의 상자로 간다.
- $I(q) = \operatorname{dec}(i, p, p')$이면 상자는 첫 걸음에 테이프 $i$의 글자가 $1$이면 지우고 왼쪽으로 한 칸 옮기며 상태 $1$로, ${\blacktriangleright}$이면 그대로 두고 상태 ${\blacktriangleright}$로 멈추는 기계이다(이어 붙이기의 증명의 꺼내는 기계). $1$로 멈추면 $p$의 상자로, ${\blacktriangleright}$로 멈추면 $p'$의 상자로 간다.

$h$의 상자로 가라는 것은 출구로 가라는 것으로 읽는다. 상자의 처음 상태는 모두 멈춤 상태가 아니므로 (∗)가 성립한다. 처음 상자는 $q_0$의 것이다. $y \in W_r$의 단어의 열을 $1^y = (1^{y(1)}, \dots, 1^{y(r)})$로 쓰자. $q \ne h$이고 $(q, y) \to_{\mathcal{N}} (p, z)$이면 이어 붙이기의 (1)에 의해, $q$의 상자에 $1^y$의 더미 배치로 들어간 기계는 한 걸음 또는 두 걸음 뒤에 $1^z$의 더미 배치로 $p$의 상자(또는 $p = h$이면 출구)에 이른다. $1^{y(i)}$의 끝 글자가 ${\blacktriangleright}$인 것은 정확히 $y(i) = 0$일 때이기 때문이다. 따라서 $\mathcal{N}$이 $n$걸음에 $(h, z)$로 멈추면 기계는 $n$걸음 이상 $2n$걸음 이하에 $1^z$으로 멈춘다. $\mathcal{N}$이 멈추지 않으면 [[counter-machine|계수기 기계]]의 (5)에 의해 모든 $n$에서 $n$걸음을 갈 수 있으므로, 기계는 모든 $n$에서 $n$걸음 이상 뒤에 어떤 상자에 들어가고 따라서 멈추지 않는다.

**(3)** 먼저 $\operatorname{num}$을 본다. $J$를 더 크게 잡아도 $v_j$는 같다. $J \le j$에서 $\nu(\square) = 0$이므로 $v_j = 0$이 $v_j = v_{j+1} \cdot b + \nu(\tau(j))$를 만족하기 때문이다. 그래서 $\operatorname{num}(\tau)$는 $\tau$에서 정해지고, 이 등식은 모든 $j \ge 0$에서 성립한다. $u_0 = 0$, $u_{p+1} = \nu(\tau(p)) \cdot b^p + u_p$로 두면, $p$에 대한 [[mathematical-induction|귀납법]]으로 다음이 성립한다.
$$
\begin{gathered}
\operatorname{num}(\tau) = v_p \cdot b^p + u_p, \\
0 \le u_p < b^p
\end{gathered}
$$
$p = 0$이면 $v_0 \cdot 1 + 0$이고 $0 < 1$이다. $p$에서 성립하면 $v_p = v_{p+1} \cdot b + \nu(\tau(p))$를 넣어 첫 식이 나오고, $\nu(\tau(p)) \le b - 1$이므로 $u_{p+1} < (b - 1) b^p + b^p = b^{p+1}$이다. [[division-theorem|나눗셈 정리]]의 유일성에 의해 $v_p$는 $\operatorname{num}(\tau)$를 $b^p$으로 나눈 몫이고, $\nu(\tau(p))$는 $v_p$를 $b$로 나눈 나머지이다. [[division-and-primes-are-primitive-recursive|나눗셈과 소수는 원시 재귀]]의 (2)의 기호로 쓰면 다음과 같다.
$$
\begin{aligned}
(\star) \quad &\nu(\tau(p)) \\
&= \operatorname{rem}(b, \operatorname{quo}(b^p, \operatorname{num}(\tau)))
\end{aligned}
$$
또 $\tau$의 칸 $p$의 글자 $g$를 $g'$으로 바꾼 테이프를 $\tau'$이라 하면, $v_{p+1}$과 $u_p$는 바뀌지 않으므로
$$
\begin{aligned}
(\star\star) \quad &\operatorname{num}(\tau') \\
&= (\operatorname{num}(\tau) + \nu(g') b^p) \\
&\quad - \nu(g) b^p
\end{aligned}
$$
이다.

배치 $(q, \tau, p)$를 길이 $2m + 1$인 기호열
$$
\begin{aligned}
\langle &\nu(q), \operatorname{num}(\tau_1), \dots, \operatorname{num}(\tau_m), \\
&p_1, \dots, p_m \rangle
\end{aligned}
$$
의 부호 $\operatorname{code}$로 적는다([[code-of-finite-sequence|유한열의 부호]]). 부호가 $c$인 배치에서 $q \in Q$, $a \in \Gamma^m$에 대하여 "상태가 $q$이고 읽는 글자의 열이 $a$이다"는 $(c)_1 = \nu(q)$이고 모든 $i$에서 $\operatorname{rem}(b, \operatorname{quo}(b^{(c)_{1+m+i}}, (c)_{1+i})) = \nu(a_i)$라는 것이다($(\star)$). 이 관계는 $c$에 대한 원시 재귀 관계이다([[division-and-primes-are-primitive-recursive|나눗셈과 소수는 원시 재귀]]의 (2), 유한열의 부호의 (4), [[basic-primitive-recursive-functions|기본적인 원시 재귀 함수]]의 (3), [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (2), (3)). $\delta(q, a) = (q', b', \mu)$일 때 다음 배치의 부호는, $\pi_i = (c)_{1+m+i}$로 줄여 쓸 때
$$
\begin{gathered}
\nu(q'), \\
\bigl((c)_{1+i} + \nu(b'_i) b^{\pi_i}\bigr) \mathbin{\dot{-}} \nu(a_i) b^{\pi_i}, \\
\pi_i + 1, \ \pi_i \text{ 또는 } \pi_i \mathbin{\dot{-}} 1
\end{gathered}
$$
을 성분으로 하는 부호이다($1 \le i \le m$, 첫 줄, 둘째 줄의 $m$개, 셋째 줄의 $m$개의 순서). 셋째 줄은 $\mu_i$가 $1$, $0$, $-1$인지에 따라 고른다. $(\star\star)$에 의해 둘째 줄의 뺄셈은 보통의 뺄셈이고, $\mu_i = -1$이면 $p_i \ge 1$이므로 셋째 줄도 그렇다. 이것은 $c$의 원시 재귀 함수이다. $Q$와 $\Gamma^m$이 유한하므로, 원시 재귀 관계의 (5)의 경우 나누기에 의해, $c$가 배치의 부호이면 값이 다음 배치의 부호인 $1$자리 원시 재귀 함수 $\operatorname{st}$가 있다(어느 경우도 아니면 값을 $0$으로 한다).

처음 배치의 부호를 본다. $\operatorname{num}(\operatorname{tape}(1^0)) = \nu({\blacktriangleright})$이고, $\operatorname{tape}(1^{x+1})$은 $\operatorname{tape}(1^x)$의 칸 $x + 1$의 $\square$를 $1$로 바꾼 것이므로 $(\star\star)$에 의해
$$
\begin{aligned}
&\operatorname{num}(\operatorname{tape}(1^{x+1})) \\
&\quad = \operatorname{num}(\operatorname{tape}(1^x)) + \nu(1) b^{x+1}
\end{aligned}
$$
이다. 따라서 $x$에서 값이 $\operatorname{num}(\operatorname{tape}(1^x))$인 함수는 원시 재귀 함수이고, $I_M(1^{x_1}, \dots, 1^{x_k})$의 부호는 $\vec{x}$의 원시 재귀 함수이다. $\operatorname{st}$를 되풀이하는 원시 재귀로 $t$걸음 뒤의 배치의 부호 $C(\vec{x}, t)$는 $(k+1)$자리 원시 재귀 함수이고, (3)의 함수들은 그 성분이다.

**(2)** (i)에서 (ii)로. $f$가 $k$자리 부분함수로서 부분 재귀 함수라 하자. [[counter-machines-compute-partial-recursive-functions|계수기 기계는 부분 재귀 함수를 모두 계산한다]]의 (1)에 의해 $f$를 깨끗하게 계산하는, 계수기가 $r \ge k + 1$개인 계수기 기계 $\mathcal{N}$이 있다. (1)의 프로그램에, $\{1, \dots, r\}$에서 자기 자신으로 가고 $k + 1$과 $r$을 맞바꾸며 나머지를 그대로 두는 $\sigma$로 이어 붙이기의 (7)을 쓴다. 얻은 프로그램은 $(1^{x_1}, \dots, 1^{x_k}, \varepsilon, \dots, \varepsilon)$ 전체의 집합 위에서, $\vec{x} \in \operatorname{dom} f$일 때 정의되고 $r$번째 단어가 $1^{f(\vec{x})}$인 부분함수를 실행한다. $k \ge 1$이면 이어 붙이기의 (9)의 (iii)이 $f$를 튜링 계산하는 기계를 준다. $k = 0$이면 처음 배치는 모든 테이프가 $\operatorname{tape}(\varepsilon)$이고 머리가 칸 $0$에 있는 배치이고, 이것은 이미 더미 배치이므로 이 프로그램이 $f$를 튜링 계산한다.

(ii)에서 (i)로. $M$이 $f$를 튜링 계산한다고 하자. (3)의 기호로, $\nu(q^t)$가 유한집합 $\nu(H)$의 원소인 $\langle \vec{x}, t \rangle$ 전체는 원시 재귀 관계이다($H = \emptyset$이면 빈 관계이다). [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (6)에 의해, 그런 가장 작은 $t$를 값으로 하는 $k$자리 부분함수 $e$는 부분 재귀 함수이다. $e$의 정의역은 $M$이 멈추는 $\vec{x}$ 전체, 곧 $\operatorname{dom} f$이고 $e(\vec{x})$는 멈춘 시각이다.

테이프 $\tau$에 대하여 $\operatorname{out}(\tau)$의 길이는 $\tau(z + 1) = \square$인 가장 작은 $z \ge 0$이다. $n = \operatorname{num}(\tau)$라 하면 $(\star)$에 의해 이것은 $\operatorname{rem}(b, \operatorname{quo}(b^{z+1}, n)) = 0$인 가장 작은 $z$이다. $b \ge 2$이므로 $b^{n+1} > n$이고(귀납법으로 $b^j \ge j + 1$이다), $z = n$에서 몫이 $0$이라 이 조건이 성립한다. 따라서 [[bounded-minimization|유계 최소화]]의 (5)에 의해 $n$에서 이 가장 작은 $z$를 값으로 하는 함수 $\operatorname{len}_{\mathrm{out}}$은 원시 재귀 함수이다. $\vec{x} \in \operatorname{dom} f$이면
$$
\begin{aligned}
&f(\vec{x}) \\
&\quad = \operatorname{len}_{\mathrm{out}}(\operatorname{num}(\tau_m^{e(\vec{x})}))
\end{aligned}
$$
이고 오른쪽은 (3)의 함수와 $e$의 합성이므로, 부분 재귀 함수와 재귀 함수의 (1), (4)에 의해 $f$는 부분 재귀 함수이다.

**(4)** 계수기 기계는 부분 재귀 함수를 모두 계산한다의 (3)에 의해, $(q_0, \langle x \rangle \frown \vec{0}_{r-1})$에서 멈추는 수 $x$ 전체의 집합 $K$가 결정가능 집합이 아닌 계수기 기계 $\mathcal{N}$이 있다. (1)의 프로그램과 이어 붙이기의 (9)의 (iii)에 의해, $I_M(1^x)$에서 멈추는 것이 정확히 $x \in K$일 때인 튜링 기계 $M$이 있다. [[single-tape-simulation|테이프 하나로 흉내 내기]]의 (1)에 의해 같은 성질을 갖는, 테이프가 $1$개인 기계가 있다.

**(5)** $B$가 결정가능 집합이라 하자. $\chi_B$는 재귀 함수이므로 (2)의 증명에서처럼 모든 $(1^x, \varepsilon, \dots, \varepsilon)$에서 정의되고 마지막 단어가 $1^{\chi_B(x)}$인 부분함수를 실행하는 프로그램 $P$가 있다. 이어 붙이기의 (9)의 (i)의 프로그램, $P$, 마지막 테이프의 글자를 보고 그 글자를 이름으로 하는 상태로 멈추는 기계를 차례로 잇고, 마지막 기계가 $1$로 멈추면 출구 $q_+$로, ${\blacktriangleright}$로 멈추면 출구 $q_-$로 가는 흐름표를 쓴다. 첫째와 셋째 상자의 처음 상태는 멈춤 상태가 아니므로 (∗)가 성립한다. 이 기계는 모든 $1^x$에서 멈추고, 수용하는 것은 정확히 $\chi_B(x) = 1$일 때이다. 길이가 $n$인 $\{1\}$ 위의 단어는 $1^n$ 하나이므로 $T(n)$을 $1^n$에서의 멈춘 시각으로 두면 된다.

거꾸로 $M$이 $\{1^x : x \in B\}$를 $T$ 시간 안에 결정한다고 하자. $M$은 모든 $1^x$에서 멈추므로 (2)의 증명의 $e$는 전역, 곧 재귀 함수이고, $x \in B$인 것은 정확히 $\nu(q^{e(x)}) = \nu(q_+)$일 때이다. (3)의 함수와 $e$의 합성은 재귀 함수이므로([[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (5)), [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (3), (7)에 의해 $B$는 결정가능 집합이다.
:::

## 예시와 반례

:::example[테이프를 수로 읽기]
$\Gamma = \{\square, {\blacktriangleright}, 1\}$이고 $\nu(\square) = 0$, $\nu({\blacktriangleright}) = 1$, $\nu(1) = 2$라 하면 $b = 3$입니다. $\operatorname{tape}(11)$은 칸 $0, 1, 2$에 숫자 $1, 2, 2$가 있으므로
$$
1 + 2 \cdot 3 + 2 \cdot 9 = 25
$$
입니다. 칸 $1$의 숫자를 읽으려면 $25$를 $3$으로 나눈 몫 $8$을 다시 $3$으로 나눈 나머지 $2$를 구합니다. 칸 $1$의 글자를 $\square$로 바꾸면 $25 + 0 \cdot 3 - 2 \cdot 3 = 19$이고, $19 = 1 + 0 \cdot 3 + 2 \cdot 9$입니다.
:::

:::example[덧셈을 하는 기계]
$2$자리 함수 $x + y$는 원시 재귀 함수이므로 (2)에 의해 이것을 튜링 계산하는 기계가 있습니다. 직접 만들 수도 있습니다. $1^x$과 $1^y$을 이어 붙이면 $1^{x+y}$이므로 [[building-turing-machines|튜링 기계 이어 붙이기]]의 직관에 있는, 두 단어를 이어 붙이는 기계가 덧셈을 튜링 계산합니다. $1$만 쓰는 단어에서 이어 붙이기는 덧셈입니다.
:::

:::counterexample[멈추는지를 대답하는 기계는 없다]
(4)의 집합을 $K$, 기계를 $M$이라 합시다. $M$ 자신은 $x \in K$이면 멈추므로 "예"라고는 답하는 셈입니다. 그러나 (5)에 의해, 모든 $1^x$에서 멈추고 $x \in K$일 때만 수용하는 튜링 기계는 없습니다. $M$을 백만 걸음 돌려 보고 멈추지 않으면 거부하는 기계는, 백만 걸음보다 늦게 멈추는 $x \in K$가 있으면 그 $x$에서 틀립니다. 걸음 수를 $x$의 재귀 함수로 바꾸어도 어느 $x$에서는 틀립니다.
:::

:::counterexample[수를 다르게 적으면 단어가 달라진다]
이 항목은 수 $x$를 길이가 $x$인 단어로 적습니다. $x = 1000$이면 입력의 길이가 $1000$입니다. 이진법으로 적으면 $1000$은 $1111101000$이라 길이가 $10$입니다. 무엇을 계산할 수 있는지는 어느 쪽으로 적어도 같지만, 걸음 수를 입력의 길이로 재면 두 방법의 답이 크게 달라집니다.
:::

## 확인 질문

:::check[ν(□) = 0 으로 정하지 않고 ν(□) = 1 로 정하면 num 의 정의에서 무엇이 잘못될까요?]
테이프의 오른쪽에는 $\square$가 끝없이 이어집니다. $\square$의 숫자가 $1$이면 모든 자리에 $1$이 있어야 하므로 수 하나로 적을 수 없습니다. $J$에서 끊으면 $J$를 다르게 잡을 때마다 다른 수가 나옵니다. $\square$가 $0$이면 높은 자리의 $0$을 쓰든 안 쓰든 같은 수입니다.
:::

:::check[(2)의 (ii)에서 (i)로 가는 증명에서 원시 재귀 함수가 아닐 수 있는 것은 어디일까요?]
멈춘 시각 $e$를 찾는 최소화입니다. $t$걸음 뒤의 배치와 마지막 테이프의 단어를 읽는 일은 원시 재귀 함수입니다. 멈춘 시각이 $\vec{x}$의 어떤 원시 재귀 함수 이하라는 것을 알면 유계 최소화로 바꿀 수 있고, 그때 $f$는 원시 재귀 함수입니다.
:::
