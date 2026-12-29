---
title: 머리 프로그램과 로그 공간
title_en: Multihead Programs and Logarithmic Space
aliases: [머리 프로그램, 여러 머리 프로그램, 묶음, 묶음의 값, 로그 공간의 특징짓기, multihead program, multihead automaton, two-way multihead automaton, pointer program, logarithmic space]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q45"]
level: undergrad
summary: 입력의 자리를 값으로 갖는 변수 몇 개와 유한 개의 상태만으로 움직이는 프로그램을 정의한다. 이런 프로그램으로 큰 수의 덧셈, 곱셈, 나눗셈과 되풀이를 할 수 있고, 결정적인 프로그램이 결정하는 언어는 정확히 L 의 언어, 비결정적인 프로그램이 수용하는 언어는 정확히 NL 의 언어임을 증명한다.
requires: [turing-machine, time-and-space-of-a-turing-machine, building-turing-machines, nondeterministic-turing-machine, space-complexity-classes, iteration-in-bounded-space, polynomial-time-binary-arithmetic, formal-language, number-of-functions, pigeonhole-principle, power-set, prime-power-divisors, division-theorem, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:30318–30403 (읽기만 하는 입력 테이프, 로그 공간, 배치의 개수), 30500–30533 (풀이 예), 31255–31257 (연습문제)"
    checked: original
    note: "로그 공간의 뜻을 정해진 개수의 자리와 계수기를 드는 것으로 설명한다. 이 항목은 그 말을 머리 프로그램으로 정의하고, 두 방향의 증명은 이 강의의 진술로 새로 썼다. 예시 '회문을 손가락 둘로 알아보기'는 자리 몇 개를 들고 입력의 두 글자를 견주는 출처의 풀이 예와 같은 발상이고 언어가 다르다. NL 이 합집합에 닫혀 있다는 연습문제는 (6)의 앞쪽이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Machines/Turing/MultiTape/Complexity/LogSpace/ConfigurationGraph.lean, CounterProgram.lean (파일 머리의 설명과 computableInLogSpace)"
    checked: original
    note: "ConfigurationGraph.lean 은 로그 공간 기계의 배치를 (n + 2) 의 정해진 거듭제곱보다 작은 수로 적는다. (4)의 한쪽 방향의 발상이 이와 같다. CounterProgram.lean 의 프로그램은 자연수를 담는 레지스터와 사칙연산을 처음부터 갖고, 레지스터의 값이 (n + 1) 의 정해진 거듭제곱 이하이면 로그 공간에서 계산된다고 한다. 이 항목의 변수는 입력의 자리만 값으로 갖고, 큰 수의 셈은 (3)에서 만든다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수, 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이고, 글자 $\square$와 ${\blacktriangleright}$는 [[turing-machine|튜링 기계]], 선택 단어는 [[nondeterministic-turing-machine|비결정적 튜링 기계]], $\mathsf{L}$과 $\mathsf{NL}$은 [[space-complexity-classes|공간 복잡도 모임]], 단어와 언어는 [[formal-language|언어와 언어의 연산]], 멱집합 $\mathscr{P}(X)$는 [[power-set|멱집합]]의 것이다. $A$는 입력 알파벳이고 $\hat{A} = A \cup \{\square, {\blacktriangleright}\}$이다. $x \in A^*$이고 $n = |x|$일 때 $0$ 이상 $n + 1$ 이하인 수를 $x$의 **자리**라 하고, 자리 $p$의 글자 $x[p]$를 $x[0] = {\blacktriangleright}$, $1 \le p \le n$이면 $x[p] = x(p)$, $x[n + 1] = \square$로 정한다. 자리는 $n + 2$개이다.

**머리 프로그램.** $m \ge 1$이라 하자. 변수가 $m$개인 $A$ 위의 **비결정적 머리 프로그램**(nondeterministic multihead program)은 묶음 $\mathcal{P} = (m, Q, q_0, H, \delta_0, \delta_1)$이다. $Q$는 정수의 유한집합이고 그 원소를 상태라 하며, $q_0 \in Q$는 처음 상태, $H \subseteq Q$의 원소는 **출구**이다. $a = 0, 1$에서
$$
\begin{aligned}
\delta_a :{} &(Q - H) \times \hat{A}^m \\
&\times \mathscr{P}(\{1, \dots, m\} \times \{1, \dots, m\}) \\
&\to Q \times \mathcal{C}^m
\end{aligned}
$$
는 함수이다. $\mathcal{C}$는 $m + 3$개의 **명령** "$0$으로", "$+1$", "$-1$", "$j$를 따라"($1 \le j \le m$)의 집합이다. $\delta_0 = \delta_1$이면 $\mathcal{P}$를 **결정적**이라 하고 그냥 **머리 프로그램**(multihead program)이라 한다.

$x \in A^*$에서 $\mathcal{P}$의 **배치**는 상태 $q$와 $x$의 자리 $m$개의 열 $v = (v_1, \dots, v_m)$의 묶음 $(q, v)$이고, $v_i$를 $i$번째 **변수**의 값이라 한다. $q \notin H$이고
$$
\begin{aligned}
&\delta_a(q, (x[v_1], \dots, x[v_m]), \\
&\quad \{(i, j) : v_i = v_j\}) \\
&= (q', (\kappa_1, \dots, \kappa_m))
\end{aligned}
$$
이면 $\delta_a$에 의한 다음 배치는 $(q', v')$이다. $\kappa_i$가 "$0$으로"이면 $v'_i = 0$, "$+1$"이면 $v'_i$는 $v_i + 1$과 $n + 1$ 가운데 작은 것, "$-1$"이면 $v'_i$는 $v_i \ge 1$일 때 $v_i - 1$이고 $v_i = 0$일 때 $0$, "$j$를 따라"이면 $v'_i = v_j$이다. "$i$를 따라"는 $v_i$를 그대로 두라는 명령이다. $q \in H$이면 다음 배치는 $(q, v)$ 자신이다. 선택 단어 $e$를 따라간다는 것은 비결정적 튜링 기계에서와 같이 $i$번째 걸음에 $e$의 $i$번째 글자 $a$에 대한 $\delta_a$를 쓴다는 것이다. 상태가 $H$의 원소가 되면 그 출구로 **끝난다**고 한다.

**결정한다, 수용한다.** $H = \{q_+, q_-\}$, $q_+ \ne q_-$이고 $L \subseteq A^*$라 하자. 처음 배치는 $(q_0, (0, \dots, 0))$이다. 머리 프로그램이 모든 $x \in A^*$의 처음 배치에서 시작해 끝나고, $x \in L$이면 $q_+$로, $x \notin L$이면 $q_-$로 끝나면 $A$ 위의 언어 $L$을 **결정한다**고 한다. 비결정적 머리 프로그램이 $A$ 위의 언어 $L$을 **수용한다**는 것은, 모든 $x \in A^*$에서 $x \in L$인 것이 정확히 처음 배치에서 $q_+$로 끝나는 선택 단어가 있을 때라는 것이다. 끝나지 않는 선택이 있어도 된다.

**묶음과 그 값.** $b \ge 1$일 때 $0$ 이상 $b$ 미만인 수의 열에 대하여 $\operatorname{dig}_b(\,) = 0$이고 $\operatorname{dig}_b(d_1, \dots, d_r) = \operatorname{dig}_b(d_1, \dots, d_{r-1}) \cdot b + d_r$로 정한다. 서로 다른 변수 $r \ge 1$개를 정해진 순서로 적은 $V = (i_1, \dots, i_r)$를 길이 $r$인 **묶음**(block)이라 하고, 변수의 값이 $v$일 때 $\overline{V} = \operatorname{dig}_{n+2}(v_{i_1}, \dots, v_{i_r})$를 $V$의 **값**이라 한다.

다음이 성립한다. $x \in A^*$이고 $n = |x|$이다.

1. (배치의 개수) $x$에서 $\mathcal{P}$의 배치는 $|Q|(n + 2)^m$개이다. 결정적인 $\mathcal{P}$가 어떤 배치에서 시작해 끝나면 $|Q|(n + 2)^m$보다 적은 걸음에 끝난다. 비결정적인 $\mathcal{P}$가 어떤 배치에서 시작해 어떤 선택 단어로 출구 $h$에 이르면, 길이가 $|Q|(n + 2)^m$보다 작은 선택 단어로도 $h$에 이른다.
2. (잇기)
   - (i) $\mathcal{P}_1, \dots, \mathcal{P}_l$($l \ge 1$)이 변수의 개수가 같은 비결정적 머리 프로그램이고 $E$는 정수의 유한집합, $1 \le j_0 \le l$이라 하자. $\mathcal{P}_j$와 그 출구 $h$마다 다음에 갈 곳 $\gamma(j, h) \in \{1, \dots, l\} \cup \{\text{출구 } \eta : \eta \in E\}$를 정하자. 그러면 $\mathcal{P}_{j_0}$에서 시작하여, $\mathcal{P}_j$가 출구 $h$로 끝나면 변수의 값을 그대로 두고 한 걸음에 $\gamma(j, h)$로 가는 비결정적 머리 프로그램 $\mathcal{P}$가 있다. $\mathcal{P}$의 출구의 집합은 $E$이다. $\mathcal{P}_j$를 도는 동안 $\mathcal{P}$의 변수의 값은 같은 선택을 따라간 $\mathcal{P}_j$에서와 같다. $\mathcal{P}_1, \dots, \mathcal{P}_l$이 모두 결정적이면 $\mathcal{P}$도 결정적이다.
   - (ii) (변수 더하기) 변수가 $m$개인 비결정적 머리 프로그램을, 변수가 $m' \ge m$개인 프로그램에서 서로 다른 변수 $m$개를 골라 그 위에서 돌릴 수 있다. 나머지 변수의 값은 바뀌지 않는다.
   - (iii) (고르기) 출구가 둘이고, 변수의 값을 그대로 둔 채 선택에 따라 첫째나 둘째 출구로 한 걸음에 끝나는 비결정적 머리 프로그램이 있다.
3. (묶음의 셈) 길이 $r$인 묶음의 값은 $0$ 이상 $(n + 2)^r$ 미만이고, 이 범위의 수마다 그것을 값으로 하는 $r$개의 자리의 열이 정확히 하나 있다. 아래에서 $U$, $V$, $W$, $W'$은 길이가 $r$이고 같은 변수를 함께 쓰지 않는 묶음이며, $N = n + 2$이다. 빌리는 변수를 몇 개 더 두면 다음을 하는 결정적인 머리 프로그램이 있다. 이 프로그램들은 모든 $x$와 변수의 모든 값에서 끝나고, 빌리는 변수와 바꾸겠다고 적은 묶음 말고는 변수의 값을 바꾸지 않는다. 빌리는 변수에는 처음에 무엇이 있어도 된다.
   - (i) $\overline{V}$를 $0$으로, $\overline{U}$로, 정해 둔 수 $c < 2^r$로, $n$으로, $n + 1$로 바꾸기. $V$에 들지 않은 변수 $i$의 값을 $\overline{V}$로 하기. $\overline{U} = \overline{V}$인지, $\overline{U} < \overline{V}$인지에 따라 다른 출구로 끝나기.
   - (ii) $\overline{V} + 1 < N^r$이면 $\overline{V}$를 $1$ 늘리고 한 출구로, 아니면 $\overline{V}$를 $0$으로 바꾸고 다른 출구로 끝나기. $\overline{V} \ge 1$이면 $\overline{V}$를 $1$ 줄이고 한 출구로, 아니면 그대로 두고 다른 출구로 끝나기.
   - (iii) $\overline{U} + \overline{V} < N^r$이면 $\overline{W}$를 $\overline{U} + \overline{V}$로 하고 한 출구로, 아니면 다른 출구로 끝나기(이때 $\overline{W}$는 아무 값이어도 된다). $\overline{U} \cdot \overline{V}$에 대해서도 같다. $\overline{V} \ge 1$이면 $\overline{W}$와 $\overline{W'}$을 $\overline{U}$를 $\overline{V}$로 나눈 몫과 나머지로 하고 한 출구로, $\overline{V} = 0$이면 다른 출구로 끝나기.
   - (iv) (묶음으로 도는 되풀이) 비결정적 머리 프로그램 $\mathcal{B}$의 출구가 하나이고 $\mathcal{B}$가 $U$와 $W$의 변수를 바꾸지 않는다고 하자. $\overline{W} = 0, 1, \dots, \overline{U} - 1$의 순서로 $\mathcal{B}$를 한 번씩 하고 $\overline{W} = \overline{U}$로 끝나는 비결정적 머리 프로그램이 있다. $\overline{U} = 0$이면 $\mathcal{B}$를 하지 않는다. $\mathcal{B}$가 결정적이면 이 프로그램도 결정적이고, $\mathcal{B}$가 늘 끝나면 이 프로그램도 늘 끝난다.
4. ($\mathsf{L}$) $L \subseteq A^*$일 때 $L \in \mathsf{L}$인 것은 정확히 $A$ 위의 언어 $L$을 결정하는 머리 프로그램이 있을 때이다.
5. ($\mathsf{NL}$) $L \subseteq A^*$일 때 $L \in \mathsf{NL}$인 것은 정확히 $A$ 위의 언어 $L$을 수용하는 비결정적 머리 프로그램이 있을 때이다.
6. (합집합과 교집합) $L_1, L_2 \in \mathsf{NL}$이면 $L_1 \cup L_2, L_1 \cap L_2 \in \mathsf{NL}$이다.
:::

:::english
Numbers and input alphabets are as in "time and space of a Turing machine", the letters $\square$ and ${\blacktriangleright}$ as in "Turing machine", choice words as in "nondeterministic Turing machine", $\mathsf{L}$ and $\mathsf{NL}$ as in "space complexity classes", words and languages as in "languages and operations on languages", and the power set $\mathscr{P}(X)$ as in "power set". $A$ is an input alphabet and $\hat{A} = A \cup \{\square, {\blacktriangleright}\}$. For $x \in A^*$ and $n = |x|$, the numbers from $0$ to $n + 1$ are called the **positions** of $x$, and the letter $x[p]$ at position $p$ is defined by $x[0] = {\blacktriangleright}$, $x[p] = x(p)$ for $1 \le p \le n$, and $x[n + 1] = \square$. There are $n + 2$ positions.

**Multihead programs.** Let $m \ge 1$. A **nondeterministic multihead program** over $A$ with $m$ variables is a tuple $\mathcal{P} = (m, Q, q_0, H, \delta_0, \delta_1)$. Here $Q$ is a finite set of integers whose elements are called states, $q_0 \in Q$ is the initial state, and the elements of $H \subseteq Q$ are the **exits**. For $a = 0, 1$,
$$
\begin{aligned}
\delta_a :{} &(Q - H) \times \hat{A}^m \\
&\times \mathscr{P}(\{1, \dots, m\} \times \{1, \dots, m\}) \\
&\to Q \times \mathcal{C}^m
\end{aligned}
$$
is a function. $\mathcal{C}$ is the set of the $m + 3$ **commands** "to $0$", "$+1$", "$-1$" and "follow $j$" ($1 \le j \le m$). If $\delta_0 = \delta_1$, we call $\mathcal{P}$ **deterministic**, or simply a **multihead program**.

A **configuration** of $\mathcal{P}$ on $x \in A^*$ is a pair $(q, v)$ of a state $q$ and a sequence $v = (v_1, \dots, v_m)$ of $m$ positions of $x$; $v_i$ is called the value of the $i$-th **variable**. If $q \notin H$ and
$$
\begin{aligned}
&\delta_a(q, (x[v_1], \dots, x[v_m]), \\
&\quad \{(i, j) : v_i = v_j\}) \\
&= (q', (\kappa_1, \dots, \kappa_m)),
\end{aligned}
$$
then the next configuration by $\delta_a$ is $(q', v')$, where $v'_i = 0$ if $\kappa_i$ is "to $0$"; $v'_i$ is the smaller of $v_i + 1$ and $n + 1$ if $\kappa_i$ is "$+1$"; $v'_i$ is $v_i - 1$ if $v_i \ge 1$ and $0$ if $v_i = 0$, when $\kappa_i$ is "$-1$"; and $v'_i = v_j$ if $\kappa_i$ is "follow $j$". "Follow $i$" is the command to leave $v_i$ as it is. If $q \in H$, the next configuration is $(q, v)$ itself. Following a choice word $e$ means, as for nondeterministic Turing machines, using $\delta_a$ for the $i$-th letter $a$ of $e$ in the $i$-th step. When the state becomes an element of $H$, the program is said to **end** at that exit.

**Deciding and accepting.** Let $H = \{q_+, q_-\}$, $q_+ \ne q_-$ and $L \subseteq A^*$. The initial configuration is $(q_0, (0, \dots, 0))$. A multihead program **decides** the language $L$ over $A$ if for every $x \in A^*$ it ends when started from the initial configuration, at $q_+$ if $x \in L$ and at $q_-$ if $x \notin L$. A nondeterministic multihead program **accepts** the language $L$ over $A$ if for all $x \in A^*$, $x \in L$ if and only if there is a choice word leading from the initial configuration to $q_+$. There may be choices that never end.

**Blocks and their values.** For $b \ge 1$ and sequences of numbers from $0$ to $b - 1$, let $\operatorname{dig}_b(\,) = 0$ and $\operatorname{dig}_b(d_1, \dots, d_r) = \operatorname{dig}_b(d_1, \dots, d_{r-1}) \cdot b + d_r$. A sequence $V = (i_1, \dots, i_r)$ of $r \ge 1$ distinct variables in a fixed order is called a **block** of length $r$, and when the variables have the values $v$, $\overline{V} = \operatorname{dig}_{n+2}(v_{i_1}, \dots, v_{i_r})$ is called the **value** of $V$.

The following hold. Here $x \in A^*$ and $n = |x|$.

1. (Number of configurations) $\mathcal{P}$ has $|Q|(n + 2)^m$ configurations on $x$. If a deterministic $\mathcal{P}$ ends when started from some configuration, it ends in fewer than $|Q|(n + 2)^m$ steps. If a nondeterministic $\mathcal{P}$ reaches an exit $h$ from some configuration by some choice word, it also reaches $h$ by a choice word of length less than $|Q|(n + 2)^m$.
2. (Joining)
   - (i) Let $\mathcal{P}_1, \dots, \mathcal{P}_l$ ($l \ge 1$) be nondeterministic multihead programs with the same number of variables, $E$ a finite set of integers and $1 \le j_0 \le l$. For each $\mathcal{P}_j$ and each of its exits $h$ choose where to go next, $\gamma(j, h) \in \{1, \dots, l\} \cup \{\text{exit } \eta : \eta \in E\}$. Then there is a nondeterministic multihead program $\mathcal{P}$ that starts with $\mathcal{P}_{j_0}$ and, whenever $\mathcal{P}_j$ ends at the exit $h$, goes to $\gamma(j, h)$ in one step leaving the values of the variables as they are. The set of exits of $\mathcal{P}$ is $E$. While $\mathcal{P}_j$ is running, the values of the variables of $\mathcal{P}$ are those of $\mathcal{P}_j$ following the same choices. If $\mathcal{P}_1, \dots, \mathcal{P}_l$ are all deterministic, so is $\mathcal{P}$.
   - (ii) (Adding variables) A nondeterministic multihead program with $m$ variables can be run on any $m$ distinct variables of a program with $m' \ge m$ variables. The values of the other variables do not change.
   - (iii) (Choosing) There is a nondeterministic multihead program with two exits that leaves the values of the variables as they are and ends in one step at the first or the second exit according to the choice.
3. (Arithmetic of blocks) The value of a block of length $r$ is at least $0$ and less than $(n + 2)^r$, and for each number in this range there is exactly one sequence of $r$ positions with that value. Below, $U$, $V$, $W$, $W'$ are blocks of length $r$ no two of which share a variable, and $N = n + 2$. With a few additional borrowed variables, there are deterministic multihead programs doing the following. These programs end for all $x$ and all values of the variables, and change no variables other than the borrowed ones and the blocks said to be changed. The borrowed variables may contain anything at the beginning.
   - (i) Changing $\overline{V}$ to $0$, to $\overline{U}$, to a fixed number $c < 2^r$, to $n$, to $n + 1$. Making $\overline{V}$ the value of a variable $i$ not in $V$. Ending at different exits according to whether $\overline{U} = \overline{V}$, and according to whether $\overline{U} < \overline{V}$.
   - (ii) If $\overline{V} + 1 < N^r$, increasing $\overline{V}$ by $1$ and ending at one exit; otherwise changing $\overline{V}$ to $0$ and ending at another exit. If $\overline{V} \ge 1$, decreasing $\overline{V}$ by $1$ and ending at one exit; otherwise leaving it as it is and ending at another exit.
   - (iii) If $\overline{U} + \overline{V} < N^r$, making $\overline{W}$ equal to $\overline{U} + \overline{V}$ and ending at one exit; otherwise ending at another exit ($\overline{W}$ may then have any value). The same for $\overline{U} \cdot \overline{V}$. If $\overline{V} \ge 1$, making $\overline{W}$ and $\overline{W'}$ the quotient and remainder of $\overline{U}$ divided by $\overline{V}$ and ending at one exit; if $\overline{V} = 0$, ending at another exit.
   - (iv) (Loops over a block) Let $\mathcal{B}$ be a nondeterministic multihead program with one exit that does not change the variables of $U$ and $W$. There is a nondeterministic multihead program that does $\mathcal{B}$ once for each of $\overline{W} = 0, 1, \dots, \overline{U} - 1$ in this order and ends with $\overline{W} = \overline{U}$. If $\overline{U} = 0$, $\mathcal{B}$ is not done at all. If $\mathcal{B}$ is deterministic, so is this program, and if $\mathcal{B}$ always ends, so does this program.
4. ($\mathsf{L}$) For $L \subseteq A^*$, $L \in \mathsf{L}$ if and only if there is a multihead program deciding the language $L$ over $A$.
5. ($\mathsf{NL}$) For $L \subseteq A^*$, $L \in \mathsf{NL}$ if and only if there is a nondeterministic multihead program accepting the language $L$ over $A$.
6. (Union and intersection) If $L_1, L_2 \in \mathsf{NL}$, then $L_1 \cup L_2, L_1 \cap L_2 \in \mathsf{NL}$.
:::

## 직관

긴 글을 읽을 때 손가락으로 줄을 짚는 일을 떠올려 봅시다. 손가락 하나는 여기, 다른 하나는 저기를 짚어 두고 두 곳의 글자를 견줍니다. 손가락은 한 글자씩 앞뒤로 움직이거나, 처음으로 돌아가거나, 다른 손가락이 있는 곳으로 갑니다. 종이에 따로 적는 것은 없습니다. 머리 프로그램이 이 모습입니다. 변수 하나가 손가락 하나이고, 볼 수 있는 것은 짚은 글자와, 두 손가락이 같은 곳에 있는지뿐입니다.

메모지도 없이 할 수 있는 일이 있을까 싶지만, 손가락은 글자를 짚는 데만 쓰이지 않습니다. 손가락이 짚은 자리 자체가 $0$부터 $n + 1$까지의 수입니다. 손가락 하나는 $(n + 2)$진법의 숫자 한 자리와 같습니다. 손가락 $r$개를 나란히 놓고 자릿수로 읽으면 $(n + 2)^r - 1$까지의 수를 들고 있는 셈입니다. 이것이 묶음입니다. 자동차의 주행 거리계처럼 끝자리가 $n + 1$이면 $0$으로 돌리고 앞자리를 올리면 $1$을 더할 수 있습니다. $1$을 더할 수 있으면 되풀이해서 덧셈을, 덧셈을 되풀이해서 곱셈을 하고, 뺄셈을 되풀이해서 나눗셈을 합니다. 시간은 많이 들지만 새 손가락은 몇 개면 충분합니다.

이제 로그 공간과 같다는 것이 보입니다. 한쪽 방향은 쉽습니다. 자리 하나를 이진수로 적는 데 $\ell(n) + 1$칸이면 되므로, 손가락 $m$개를 작업 테이프에 적을 수 있습니다. 다른 방향이 이 항목의 핵심입니다. 작업 테이프에 글자가 $C\ell(n) + C$개쯤 적혀 있으면, 그것을 $b$진법의 수로 읽습니다. $b$는 글자의 종류의 수입니다. 이 수는 $2^{\ell(n)}$의 정해진 거듭제곱쯤이고, 따라서 $n$의 정해진 거듭제곱보다 크지 않습니다. 그래서 손가락 몇 개의 묶음에 들어갑니다.

테이프의 한가운데를 고치는 일은 머리의 왼쪽과 오른쪽을 따로 두 수로 적으면 쉬워집니다. 책상 위의 책 더미 둘을 생각하면 됩니다. 머리가 오른쪽으로 가면 지금 글자를 왼쪽 더미의 맨 위에 얹고 오른쪽 더미의 맨 위를 집습니다. 수로 말하면 $b$를 곱하고 더하는 일과 $b$로 나누어 몫과 나머지를 보는 일입니다.

이 정리가 있으면 로그 공간에 대한 말을 테이프 없이 할 수 있습니다. 어떤 언어가 $\mathsf{L}$에 속한다는 것을 보이려면 손가락 몇 개로 하는 방법을 말하면 됩니다. 정해진 개수라는 것이 중요합니다. 손가락의 수가 입력에 따라 늘어나면 안 됩니다.

비결정적인 프로그램은 걸음마다 둘 가운데 하나를 고릅니다. 결정적인 부품, 이를테면 곱셈을 하는 부품을 그 안에 그대로 끼워 넣을 수 있습니다. 두 선택이 같은 일을 하게 하면 되기 때문입니다.

## 증명

:::idea
프로그램을 기계로 옮길 때는 변수를 길이가 같은 이진 단어로 적는다. 기계를 프로그램으로 옮길 때는 작업 테이프의 머리 왼쪽과 오른쪽을 진법으로 쓴 두 수로 읽고, 그 두 수를 묶음에 담는다.
:::

:::hint
$2^{\ell(n)} \le 2n + 1 \le (n + 2)^2$이고 $2 \le n + 2$이다. $n = 0$일 때도 그렇다.
:::

:::hint
자리 $0$에서만 ${\blacktriangleright}$를, 자리 $n + 1$에서만 $\square$를 읽는다. 묶음에 $1$을 더할 때 어느 변수가 가장 큰 값인지 글자로 알 수 있다.
:::

:::hint
멈추지 않는 선택이 있어도 칸의 상한은 걸음 하나하나에서 나온다. 끝나는지는 따질 필요가 없다.
:::

:::proof
[[space-complexity-classes|공간 복잡도 모임]]의 번호는 "SC", [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 번호는 "IT", [[building-turing-machines|튜링 기계 이어 붙이기]]의 번호는 "BT"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로, 지수법칙은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)로 다룬다. $c < 2^c$은 $c$에 대한 [[mathematical-induction|귀납법]]으로 $c + 1 \le 2^c < 2^{c+1}$에서 나온다.

**(1)** 배치는 상태 하나와 자리 $m$개의 열이므로 [[number-of-functions|함수의 개수]]의 (4)에 의해 $K = |Q|(n + 2)^m$개이다. 결정적인 $\mathcal{P}$가 처음으로 출구에 이르는 시각이 $t$라 하자. 시각 $0, \dots, t$의 배치 가운데 같은 것이 있으면, 시각 $t_1 < t_2 \le t$의 배치가 같다고 할 때 시각 $t_1 + (t - t_2) < t$에도 출구에 이르므로 어긋난다. 따라서 $t + 1$개의 배치가 모두 다르고 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $t + 1 \le K$이다. 비결정적인 $\mathcal{P}$에서는 $h$에 이르는 가장 짧은 선택 단어를 $e$라 하자. $e$의 두 앞부분 $e'$, $e''$($|e'| < |e''|$)을 따라간 배치가 같고 $e = e''f$이면 $e'f$로도 $h$에 이르므로 어긋난다. 따라서 $|e| + 1 \le K$이다.

**(2)** (i) $\mathcal{P}_j$의 상태 $q$마다 정수 $\alpha(j, q)$를 정하되, 이들과 $E$의 원소가 모두 다르게 한다. $\mathcal{P}$의 상태는 이 수들과 $E$의 원소이고, 처음 상태는 $\alpha(j_0, q_0^{(j_0)})$이다($q_0^{(j)}$는 $\mathcal{P}_j$의 처음 상태). $q$가 $\mathcal{P}_j$의 출구가 아니면 $\alpha(j, q)$에서 $\mathcal{P}_j$의 $q$에서와 같은 명령을 하고 새 상태 $q'$ 대신 $\alpha(j, q')$으로 간다. $h$가 $\mathcal{P}_j$의 출구이면 $\alpha(j, h)$에서 두 선택 모두 변수를 그대로 두고, $\gamma(j, h) = j'$이면 $\alpha(j', q_0^{(j')})$로, $\gamma(j, h)$가 출구 $\eta$이면 $\eta$로 간다. 걸음 수에 대한 귀납법으로 $\mathcal{P}_j$를 도는 동안의 값이 같다.

(ii) 고른 변수의 글자와 고른 변수끼리의 같음만 보고 명령을 정하고, "$j$를 따라"는 고른 변수의 번호로 바꾸고, 나머지 변수에는 그대로 두라는 명령을 준다.

(iii) 상태가 $q_0$, $h_0$, $h_1$이고 출구가 $h_0$, $h_1$이며, $q_0$에서 $\delta_a$가 변수를 그대로 두고 $h_a$로 가는 프로그램이다.

**(3)** 첫 문장을 더 일반으로, $b \ge 1$일 때 $\operatorname{dig}_b$가 $0$ 이상 $b$ 미만인 수의 길이 $r$인 열 전체에서 $0$ 이상 $b^r$ 미만인 수 전체로 가는 전단사임을 $r$에 대한 귀납법으로 보인다. $r = 0$이면 두 쪽 모두 원소가 하나이다. $r - 1$에서 성립한다고 하자. $z = tb + d$, $0 \le d < b$일 때 $0 \le z < b^r$인 것은 $0 \le t < b^{r-1}$인 것과 같다. $t \le b^{r-1} - 1$이면 $z \le (b^{r-1} - 1)b + b - 1 < b^r$이고, $t \ge b^{r-1}$이면 $z \ge b^r$이기 때문이다. [[division-theorem|나눗셈 정리]]에 의해 $z$마다 그런 $t$와 $d$가 하나씩 있으므로 귀납 가정에서 결론이 나온다.

부품을 (2)로 잇는다. 빌리는 변수는 부품마다 새로 두고, 값을 정한 뒤에 쓴다.

(i) $0$으로 바꾸는 것과 $\overline{U}$로 바꾸는 것은 명령 "$0$으로"와 "$j$를 따라"를 쓰는 한 걸음이다. 변수 $i$의 값으로 하는 것은 $V$의 마지막 변수를 $i$를 따라가게 하고 나머지를 $0$으로 하는 것이다. 어떤 변수를 $n + 1$로 하려면, 그 변수의 글자가 $\square$가 될 때까지 "$+1$"을 되풀이한다. 자리 $n + 1$에서만 $\square$를 읽으므로 많아야 $n + 1$번 만에 끝난다. 거기에서 "$-1$"을 한 번 하면 $n$이다. $\overline{U} = \overline{V}$인 것은 앞에서 보인 유일성에 의해 자리마다 두 변수의 값이 같은 것이고, 한 걸음에 볼 수 있다. $\overline{U} < \overline{V}$를 보자. 같지 않으면 처음으로 값이 다른 자리의 변수를 $i$, $j$라 할 때 $\overline{U} < \overline{V}$인 것은 $v_i < v_j$인 것과 같다. 처음 다른 자리까지의 열의 $\operatorname{dig}$의 값이 $v_i < v_j$이면 $1$ 이상 차이 나고, 자리를 하나 더할 때 $t < t'$이면 $tN + d < (t + 1)N \le t'N + d'$이기 때문이다. $v_i < v_j$인지는 빌린 변수 $g$를 $0$으로 하고, $v_g = v_i$이거나 $v_g = v_j$가 될 때까지 "$+1$"을 되풀이해서 어느 쪽이 먼저인지로 안다. 상수 $c$는 $0$으로 하고 (ii)의 $1$ 늘리기를 $c$번 이은 것이다. $c < 2^r \le N^r$이므로 넘치지 않는다.

(ii) $V = (i_1, \dots, i_r)$에서 글자가 $\square$가 아닌 마지막 변수 $i_l$을 찾아, 그것을 "$+1$" 하고 $i_{l+1}, \dots, i_r$을 $0$으로 한다. 한 걸음에 볼 수 있고 할 수 있다. $i_{l+1}, \dots, i_r$의 값은 모두 $N - 1$이었다. 끝의 변수부터 하나씩 보면, $(tN + (N - 1)) + 1 = (t + 1)N + 0$이므로 앞의 열의 값 $t$를 $1$ 늘리는 일로 옮겨 가고, 마지막에 $tN + d$가 $tN + (d + 1)$이 된다. 따라서 값이 $1$ 늘었다. 모든 글자가 $\square$이면 값이 $N^r - 1$이고, 모두 $0$으로 하고 다른 출구로 끝난다. $1$ 줄이기는 빌린 변수 $g$를 $n + 1$로 만들어 두고, 글자가 ${\blacktriangleright}$가 아닌 마지막 변수를 "$-1$" 하고 그 뒤의 변수를 $g$를 따라가게 한다. 모든 글자가 ${\blacktriangleright}$이면 값이 $0$이고 다른 출구로 끝난다.

(iii) 빌린 묶음 $T$, $T'$을 쓴다. 덧셈은 $\overline{W}$를 $\overline{U}$로, $\overline{T}$를 $0$으로 하고, $\overline{T} \ne \overline{V}$인 동안 $\overline{W}$와 $\overline{T}$를 $1$씩 늘린다. $\overline{T} < \overline{V}$인 동안만 늘리므로 $T$는 넘치지 않는다. $W$가 넘치면 다른 출구로 끝난다. $\overline{W}$는 $\overline{U}$에서 $1$씩 $\overline{V}$번 늘어나므로 넘치는 것은 정확히 $\overline{U} + \overline{V} \ge N^r$일 때이다. 곱셈은 $\overline{W}$와 $\overline{T}$를 $0$으로 하고, $\overline{T} \ne \overline{U}$인 동안 $\overline{W}$를 $\overline{V}$번 $1$씩 늘리고($T'$으로 센다) $\overline{T}$를 $1$ 늘린다. 넘치는 것은 정확히 $\overline{U} \cdot \overline{V} \ge N^r$일 때이다. 나눗셈은 $\overline{V} = 0$인지 먼저 본다. $\overline{V} \ge 1$이면 $\overline{W'}$을 $\overline{U}$로, $\overline{W}$를 $0$으로 하고, $\overline{W'} < \overline{V}$가 아닌 동안 $\overline{W'}$을 $\overline{V}$번 $1$씩 줄이고 $\overline{W}$를 $1$ 늘린다. 늘 $\overline{U} = \overline{W} \cdot \overline{V} + \overline{W'}$이고 $\overline{W} \le \overline{U}$이므로 넘치지 않는다. $\overline{W'}$이 한 번에 $1$ 이상 줄어 유한 번 만에 끝나고, 그때 $0 \le \overline{W'} < \overline{V}$이므로 나눗셈 정리에 의해 몫과 나머지이다.

(iv) $\overline{W}$를 $0$으로 하고, $\overline{W} \ne \overline{U}$인 동안 $\mathcal{B}$를 하고 $\overline{W}$를 $1$ 늘린다. $\overline{W} < \overline{U}$일 때만 늘리므로 넘치지 않는다.

**(4), (5)의 $\Leftarrow$.** $\mathcal{P} = (m, Q, q_0, \{q_+, q_-\}, \delta_0, \delta_1)$이라 하자. 상태의 이름을 바꾸어 $Q$의 원소가 모두 수라고 해도 된다. $B$를 $A$, $Q$, $\{0, 1\}$을 모두 포함하는 입력 알파벳이라 하고, $\ell$-공간 걸음을 쓴다. $x \in A^*$, $n = |x|$에 대하여 $\theta = \ell(n) + 1$로 두면 $2^\theta \ge 2(n + 1) > n + 1$이다. 배치 $(q, v)$를 단어 $m + 2$개의 열 $(q, w_1, \dots, w_m, g)$로 적는다. $q$는 한 글자이고, $w_i$는 길이가 $\theta$이고 값이 $v_i$인 $\{0, 1\}$ 위의 단어, $g$는 길이가 $\theta$이고 값이 $n + 1$인 단어이다([[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 (1)의 (iv)). 이런 $x$와 열 전체의 집합을 $D$, 그 가운데 $q \in \{q_+, q_-\}$인 것 전체를 $R$라 하자. 열의 길이는 $1 + (m + 1)\theta$이다.

*한 걸음.* $a = 0, 1$에 대하여, $D - R$에서 배치를 $\delta_a$에 의한 다음 배치로 바꾸는 함수를 $g_a$라 하자. $g_a$는 $\ell$-공간 걸음으로 실행된다. $x[v_i]$는 $w_i \in \{0\}^*$이면 ${\blacktriangleright}$이고, 아니면 IT (7)의 (v)로 얻은 단어가 $\varepsilon$일 때 $\square$, 한 글자일 때 그 글자이다. $v_i = v_j$는 $w_i = w_j$이다. 상태와 글자와 같음의 관계는 유한 가지이므로 IT (1)의 (iv)와 (vi)으로 경우를 나누고, 경우마다 IT (1)의 (v)로 새 단어들을 얻는다. "$0$으로"는 $0^{|w_i|}$이다(IT (2)의 (i)). "$+1$"은 $w_i = g$이면 $w_i$, 아니면 IT (7)의 (ii)로 값이 $1$ 큰 단어이다. $v_i \le n < 2^\theta - 1$이므로 $w_i \notin \{1\}^*$이다. "$-1$"은 $w_i \in \{0\}^*$이면 $w_i$, 아니면 IT (7)의 (ii)로 값이 $1$ 작은 단어이다. "$j$를 따라"는 $w_j$이다. IT (4)의 (i)과 (ii)에 의해 $\ell$-공간 걸음이고, 값은 다시 $D$의 원소이다.

*처음.* $x$에서 처음 배치의 열을 $\ell$-공간 걸음으로 얻는다. IT (7)의 (iv)와 (2)의 (i)로 $0^\theta$을 얻는다. $g$는 $0^\theta$에서 시작해, 값이 $1$ 이상이고 그 값의 자리에서 IT (7)의 (v)로 얻은 단어가 $\varepsilon$이 될 때까지 값을 $1$씩 늘리는 되풀이로 얻는다. 값이 $0$이면 끝나지 않고, 값이 $1$ 이상 $n$ 이하이면 글자가 있어 끝나지 않으므로, 처음으로 끝나는 값은 $n + 1$이다. 되풀이의 단어는 길이가 $\theta$이고 값이 $n + 1$ 이하인 단어이고, 끝나지 않은 단어의 값은 $n$ 이하이므로 IT (5)의 가정이 성립한다. IT (5)의 (ii)를 쓴다.

(4)를 보자. $\mathcal{P}$가 결정적이고 $L$을 결정하면, 처음 열에서 $g_0 = g_1$을 $R$에 이를 때까지 되풀이한다. 모든 $x$에서 끝나고 열의 길이는 $1 + (m + 1)(\ell(n) + 1)$로 일정하므로 IT (5)의 (ii)에 의해 $\ell$-공간 걸음이다. 끝난 열의 첫 단어가 $q_+$인지를 판정하면 $L$이 $\ell$-공간 걸음으로 판정되고, IT (4)의 (iii)에 의해 $L \in \operatorname{DSPACE}(\ell) = \mathsf{L}$이다.

(5)를 보자. $M_s$를 테이프 $1$의 머리를 $\square$를 읽을 때까지 오른쪽으로 옮기고 왼쪽으로 한 칸 옮긴 뒤 처음 열을 얻는 프로그램, $M_a$($a = 0, 1$)를 $D - R$ 위에서 $g_a$를 실행하는 프로그램이라 하자. 빈 테이프를 더해 세 프로그램의 테이프의 개수를 모두 $k$로 하고, 열의 첫 단어 $q$는 테이프 $2$에 두며, 상태의 이름을 바꾸어 서로 겹치지 않게 한다. 새 상태 $\hat{q}_+$, $\hat{q}_-$를 더해 비결정적 튜링 기계 $N$을 만든다. 처음 상태는 $M_s$의 처음 상태이고 멈춤 상태는 $\hat{q}_+$와 $\hat{q}_-$이다. $M_s$, $M_0$, $M_1$의 멈춤 상태가 아닌 상태에서는 두 전이함수 모두 그 프로그램대로 움직인다. 세 프로그램의 멈춤 상태에서는 글자와 머리를 그대로 두고, 테이프 $2$에서 읽은 글자가 $q_+$이면 $\hat{q}_+$로, $q_-$이면 $\hat{q}_-$로 가고, 그 밖이면 $\delta_a$를 맡은 전이함수가 $M_a$의 처음 상태로 간다. 글자의 집합은 세 프로그램의 글자를 모두 모은 것이고, 프로그램이 모르는 글자를 읽는 줄은 배치를 바꾸지 않게 채운다.

$I_N(x)$에서 시작하면 $M_s$의 일을 마친 뒤 처음 열의 더미 배치에서 살핀다. 그 뒤로 살필 때마다 테이프는 어떤 배치의 열의 더미 배치이고, 전이함수 $a$를 고르면 $\delta_a$에 의한 다음 배치의 열의 더미 배치에 유한 번의 걸음으로 이른다. 그 사이의 걸음에서는 두 전이함수가 같다. 따라서 $\mathcal{P}$가 $x$에서 어떤 선택 단어로 $q_+$에 이르면, 살필 때마다 그 단어의 글자를 차례로 고르는 선택 단어로 $N$이 $x$를 수용한다. 거꾸로 $N$이 $x$를 수용하면, 살필 때 고른 글자를 차례로 모은 단어로 $\mathcal{P}$가 $q_+$에 이른다. 쓴 공간을 보자. $M_s$를 한 번 돌리거나 $D - R$의 열에서 $M_a$를 한 번 돌리는 동안 작업 테이프에서 쓴 칸은 어떤 $C$에 대하여 $C\ell(n) + C$ 이하이고, 중간까지만 돌렸을 때도 그렇다. 살피는 걸음에서는 머리가 움직이지 않는다. 그래서 어떤 선택 단어를 따라가든 테이프마다 쓴 칸은 $C\ell(n) + C$ 이하이고, 쓴 공간은 $(k - 1)(C\ell(n) + C)$ 이하이다. 테이프 $1$은 늘 $\operatorname{tape}(x)$이고 머리는 $n + 1$ 이하인 칸에 있으므로 SC (2)에 의해 입력을 고치지 않는 기계로 바꾼다. $L \in \operatorname{NSPACE}(\ell) = \mathsf{NL}$이다.

**(4), (5)의 $\Rightarrow$.** SC (3)의 (iii)에 의해 $A$ 위의 언어 $L$을 $C\ell(n) + C$칸 안에 결정하는 기계 $M$, 또는 수용하는 비결정적 기계 $N$이 있다. $C \ge 1$로 잡고, 결정적인 기계는 두 전이함수가 같은 것으로 보아 $N = (k, \Gamma, \dots)$으로 함께 다룬다. $b = |\Gamma|$라 하면 $b \ge 2$이다. $d(\square) = 0$인 전단사 $d : \Gamma \to \{0, 1, \dots, b - 1\}$을 정하고, $\Gamma$의 글자의 열 $y_1, \dots, y_l$에 대하여 $\operatorname{dig}_b(d(y_1), \dots, d(y_l))$를 $\langle y_1 \cdots y_l \rangle$로 쓴다. 앞에 $\square$를 더 붙여도 이 값은 같다.

*두 수.* $x \in A^*$, $n = |x|$, $S = C\ell(n) + C$라 하자. $I_N(x)$에서 닿는 배치에서 작업 테이프 $i$를 $\tau$, 그 머리의 자리를 $p$라 하면 SC (4)의 (i)에 의해 $p < S$이고 $j \ge S$인 칸은 $\square$이다.
$$
\begin{aligned}
\lambda_i &= \langle \tau(0) \tau(1) \cdots \tau(p - 1) \rangle, \\
\rho_i &= \langle \tau(S - 1) \cdots \tau(p + 1) \rangle
\end{aligned}
$$
로 둔다. $\lambda_i$는 머리의 왼쪽을, $\rho_i$는 오른쪽을 머리에 가까운 칸이 일의 자리에 오게 읽은 것이다. $p = 0$이면 $\lambda_i = 0$이고, $p = S - 1$이면 $\rho_i = 0$이다. 두 열의 길이는 $S$ 이하이므로 (3)의 첫 부분에 의해 두 수는 $b^S$보다 작다. $r = 3bC + b$로 두면, $b \le 2^b$, SC (1)의 (ii)의 $2^{\ell(n)} \le 2n + 1 \le (n + 2)^2$, $2 \le n + 2$에서
$$
\begin{aligned}
b^S &\le 2^{bC\ell(n)} \cdot 2^{bC} \\
&\le (n + 2)^{2bC} \cdot (n + 2)^{bC} \\
&\le (n + 2)^r
\end{aligned}
$$
이다. $r$는 $x$에 달려 있지 않으므로 두 수를 길이 $r$인 묶음 $\Lambda_i$, $P_i$의 값으로 둘 수 있다. $b < 2^b \le 2^r$이므로 $b$와 $d$의 값들도 (3)의 (i)의 상수로 둘 수 있다.

*한 걸음.* 작업 테이프 $i$에서 $\alpha$를 읽고 $\beta$를 쓰고 $\mu$만큼 움직이면 두 수와 읽는 글자는 다음과 같이 바뀐다.
- $\mu = 0$이면 두 수는 그대로이고 읽는 글자는 $\beta$이다.
- $\mu = 1$이면 $\lambda_i$는 $\lambda_i b + d(\beta)$로, $\rho_i$는 $\rho_i$를 $b$로 나눈 몫으로 바뀌고, 읽는 글자는 $d$의 값이 그 나머지인 글자이다.
- $\mu = -1$이면 $\rho_i$는 $\rho_i b + d(\beta)$로, $\lambda_i$는 $\lambda_i$를 $b$로 나눈 몫으로 바뀌고, 읽는 글자는 $d$의 값이 그 나머지인 글자이다.

$\operatorname{dig}_b$의 정의와 나눗셈 정리에서 나온다. $\mu = 1$이면 다음 배치에서도 머리의 자리가 $S$보다 작으므로 $p + 1 \le S - 1$이고 $\rho_i$의 열은 비어 있지 않다. $\mu = -1$이면 전이함수의 조건 (가)에 의해 $\alpha \ne {\blacktriangleright}$이므로 $p \ge 1$이고 $\lambda_i$의 열은 비어 있지 않다. 새 값은 다음 배치의 두 수이므로 $b^S$보다 작고, 도중에 나오는 $\lambda_i b$와 $\rho_i b$도 새 값 이하이므로 (3)의 (iii)의 곱셈과 덧셈에서 넘치지 않는다.

*프로그램.* 변수는 입력 머리의 자리 $v$, 묶음 $\Lambda_i$와 $P_i$($2 \le i \le k$), 그리고 (3)의 부품이 빌리는 변수이다. $N$의 상태 $q$와 작업 테이프에서 읽는 글자 $\alpha_2, \dots, \alpha_k$의 짝마다 흐름표에 자리를 하나씩 둔다. $q$가 멈춤 상태이면 그에 맞는 출구 $q_+$나 $q_-$로 간다. 아니면 (2)의 (iii)으로 $a$를 고르고($N$이 결정적이면 고르지 않는다), $x[v]$를 보고, $\delta_a(q, (x[v], \alpha_2, \dots, \alpha_k))$에 따라 $v$를 움직이고, 작업 테이프마다 위의 셈을 (3)의 (iii)으로 하고, 나머지가 $0, \dots, b - 1$ 가운데 무엇인지 (3)의 (i)로 보아 새 상태와 새 글자의 짝의 자리로 간다. 자리는 유한 개이므로 (2)의 (i)로 하나의 프로그램이 된다. $N$이 입력을 고치지 않으므로 $v$는 "$+1$"과 "$-1$"과 그대로 두기로 정확히 움직인다. 처음에 $v = 0$, $\lambda_i = \rho_i = 0$이고 읽는 글자는 모두 ${\blacktriangleright}$이다. 칸 $0$ 말고는 작업 테이프가 비어 있기 때문이다. 따라서 모든 변수가 $0$인 처음 배치에서, $q$가 $N$의 처음 상태이고 글자가 모두 ${\blacktriangleright}$인 짝의 자리로 시작한다.

$N$의 한 걸음은 프로그램의 한 걸음 이상, 유한 번의 걸음에 해당한다. 고르는 걸음 말고는 두 선택이 같은 일을 한다. 그러므로 $N$이 결정적이고 모든 입력에서 멈추면 프로그램도 결정적이고 모든 입력에서 끝나며 답이 같다. 비결정적일 때는 $N$이 $q_+$에 이르는 선택 단어와 프로그램이 $q_+$에 이르는 선택 단어가, 고르는 걸음의 글자를 모은 것이 앞의 단어가 되게 서로 대응하므로, 한쪽이 있으면 다른 쪽도 있다.

**(6)** $L_1, L_2 \subseteq A^*$인 입력 알파벳 $A$를 잡고, (5)와 (2)의 (ii)에 의해 변수의 개수가 같은 비결정적 머리 프로그램 $\mathcal{P}_1$, $\mathcal{P}_2$가 $A$ 위의 언어 $L_1$, $L_2$를 수용한다고 하자. (2)로 잇는다. 합집합은 먼저 고르고 $\mathcal{P}_1$이나 $\mathcal{P}_2$를 하는 프로그램이 수용한다. 교집합은 $\mathcal{P}_1$이 $q_+$로 끝나면 모든 변수를 $0$으로 하고 $\mathcal{P}_2$를 하는 프로그램이 수용한다. $\mathcal{P}_1$이 $q_-$로 끝나면 거부한다. (5)에 의해 두 언어는 $\mathsf{NL}$에 속한다.
:::

## 예시와 반례

:::example[회문을 손가락 둘로 알아보기]
$\{0, 1\}$ 위의 회문 전체의 언어는 $\mathsf{L}$에 속합니다. 변수 $i$는 자리 $1$에, 변수 $j$는 자리 $n$에 둡니다. $j$는 $\square$를 읽을 때까지 오른쪽으로 가고 한 칸 돌아오면 됩니다. 두 글자가 다르면 거부하고, 같으면 $i$를 $1$ 늘리고 $j$를 $1$ 줄입니다. $j$가 ${\blacktriangleright}$를 읽으면 수용합니다. $n = 0$이면 $j$가 $1$에서 $0$으로 돌아와 바로 ${\blacktriangleright}$를 읽으므로 수용합니다. 두 테이프로 회문을 알아볼 때처럼 입력을 옮겨 적을 필요가 없습니다.
:::

:::example[빈 입력에서의 묶음]
$n = 0$이면 자리는 $0$과 $1$뿐이고 $N = 2$입니다. 자리 $0$에서는 ${\blacktriangleright}$, 자리 $1$에서는 $\square$를 읽습니다. 길이 $3$인 묶음은 이진수 세 자리이고 값은 $0$부터 $7$까지입니다. 값이 $(0, 1, 1)$이면 묶음의 값은 $3$이고, $1$을 늘리면 끝의 두 변수가 $\square$를 읽고 있으므로 $0$이 되고 첫 변수가 $1$이 되어 $(1, 0, 0)$, 곧 $4$입니다. $(1, 1, 1)$에서 늘리면 넘칩니다.
:::

:::example[두 더미로 읽은 작업 테이프]
$\Gamma = \{\square, {\blacktriangleright}, 0, 1\}$이고 $d$의 값이 차례로 $0, 1, 2, 3$이라 합시다. $b = 4$입니다. 작업 테이프가 ${\blacktriangleright} 0 1 1 \square \cdots$이고 머리가 칸 $2$에 있으면 $\lambda = 1 \cdot 4 + 2 = 6$, 읽는 글자는 $1$, $\rho = 3$입니다. $0$을 쓰고 오른쪽으로 가면 $\lambda = 6 \cdot 4 + 2 = 26$이고, $\rho = 3$을 $4$로 나눈 몫 $0$과 나머지 $3$에서 새 $\rho$는 $0$, 읽는 글자는 $1$입니다. 실제로 테이프는 ${\blacktriangleright} 0 0 1$이 되고 $1 \cdot 16 + 2 \cdot 4 + 2 = 26$입니다.
:::

:::counterexample[손가락의 수는 입력에 따라 늘 수 없다]
길이가 $n$인 입력마다 변수를 $n$개 써도 된다고 하면 이 정리가 성립하지 않습니다. 변수 $n$개로는 $0$과 $1$만 값으로 써도 $n$글자의 단어를 통째로 기억할 수 있습니다. 정의에서 $m$은 프로그램에 딸린 수이고 $x$보다 먼저 정해집니다. (1)에서 배치의 개수가 $n$의 정해진 다항식으로 유계인 것도 $m$이 정해져 있기 때문입니다.
:::

:::counterexample[끝나지 않는 프로그램은 결정하지 않는다]
상태가 $q_0$, $q_+$, $q_-$이고 $q_0$에서 변수를 그대로 두고 $q_0$에 머무는 머리 프로그램은 어떤 입력에서도 끝나지 않습니다. 비결정적 프로그램으로 보면 이것은 공집합을 수용합니다. 그러나 결정적 프로그램으로 공집합을 결정하지는 않습니다. 결정하려면 거부하는 출구로 끝나야 하기 때문입니다.
:::

## 확인 질문

:::check[두 자리가 같은지 보는 것을 정의에서 빼면 무엇을 고쳐야 할까요?]
묶음의 값을 견주는 (3)의 (i)을 다시 만들어야 합니다. 이를테면 변수 두 개를 빌려 $v_i$와 $v_j$를 옮겨 놓고 함께 $1$씩 줄여 동시에 ${\blacktriangleright}$를 읽는지 보면 됩니다. 그러므로 프로그램이 할 수 있는 일은 달라지지 않습니다. 정의에 넣어 둔 것은 프로그램을 짧게 하려는 것입니다.
:::

:::check[칸을 n 개 쓰는 기계도 같은 방법으로 머리 프로그램으로 바꿀 수 있을까요?]
이 증명으로는 안 됩니다. 작업 테이프를 $b$진법의 수로 읽으면 $b^n$쯤 되는데, 길이 $r$인 묶음에 들어가는 수는 $(n + 2)^r$보다 작습니다. $r$를 아무리 크게 정해도 $n$이 충분히 크면 $2^n$이 $(n + 2)^r$보다 커집니다. $\ell(n)$의 상수배만큼의 칸이라는 가정이 $b^S \le (n + 2)^r$에 쓰였습니다.
:::
