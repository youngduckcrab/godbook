---
title: 튜링 기계의 예
title_en: Examples of Turing Machines
aliases: [회문을 판정하는 튜링 기계, 머리를 계수기로 쓰는 기계, 멈추지 않는 튜링 기계, Turing machine for palindromes, nonhalting Turing machine]
kind: proposition
field: computer-science
msc: ["68Q04", "68Q15"]
level: undergrad
proof: full
summary: 0 을 m 개 쓰고 1 을 m 개 쓴 단어를 알아보는 두 테이프 기계, 회문을 알아보는 두 테이프 기계와 한 테이프 기계, 어떤 입력에서는 멈추지 않는 기계를 전이표로 적고, 답이 맞다는 것과 걸음 수를 증명한다. 같은 회문을 두 테이프로는 입력 길이의 일차식, 한 테이프의 이 기계로는 이차식의 걸음에 판정한다.
requires: [turing-machine, time-and-space-of-a-turing-machine, formal-language, reversal-and-homomorphisms-of-regular-languages, languages-that-are-not-regular, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: barak-introduction-tcs
    loc: "Extended example: A Turing machine for palindromes, lec_06_loops.md:112–, #turingmachinepalindrome"
    checked: original
    note: "출처의 예는 길이가 짝수인 회문을 한 테이프 기계로 판정하고, 양 끝의 글자를 다른 글자로 덮어 지워 간다. (3)은 양 끝의 글자를 지워 간다는 발상이 같고, 전이표는 따로 만들었으며 길이가 홀수인 회문도 받아들인다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "Designing Turing Machines, theory-of-computation-notes.tex:15790 (Matching two blocks), 16153 (회문 연습문제); The Turing Machine Model, 15603 (A recognizer that loops); Robustness: Multitape, Nondeterministic, and Enumerators, 16339 (Using a second tape); Measuring Time; Big-O and the Class TIME, 24210 (A second tape buys linear time)"
    checked: original
    note: "15790 행은 (1)의 언어를 한 테이프로, 16339 행과 24210 행은 두 테이프로 다룬다. 24210 행의 예는 0 을 둘째 테이프에 베껴 놓고 1 마다 하나씩 지우며, (1)의 기계는 둘째 테이프에 아무것도 쓰지 않고 머리의 자리로 센다. 회문 연습문제는 양 끝의 글자부터 견주어 지우는 기계를 묻는 것으로 (3)과 같은 발상이고, 15603 행은 어떤 입력에서도 멈추지 않는 기계의 예이다. (4)의 기계는 입력에 따라 멈추기도 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계와 전이표, 멈춘 시각은 [[turing-machine|튜링 기계]]의 것이고, 시간 안에 결정한다는 것, 수용과 거부, 쓴 칸의 수 $u_i(t)$, 입력을 고치지 않는다는 것과 $\operatorname{DTIME}$은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 단어는 [[formal-language|언어와 언어의 연산]], $\operatorname{rev}(w)$는 [[reversal-and-homomorphisms-of-regular-languages|뒤집기와 준동형]]의 것이고, $\operatorname{rev}(w) = w$인 단어 $w$를 [[languages-that-are-not-regular|회문]]이라 한다. 아래의 기계들은 $\Gamma = \{\square, {\blacktriangleright}, 0, 1\}$이고 입력은 $\{0, 1\}$ 위의 단어 $w$ 하나이며 $n = |w|$이다. 상태의 이름은 서로 다른 정수를 뜻하고, 처음 상태는 $s$이다. 움직임은 $1$이 오른쪽, $-1$이 왼쪽으로 한 칸이다.

전이표에서 $x$는 $0$과 $1$을 모두 뜻한다. (1), (2), (3)의 기계는 멈춤 상태가 $q_+$(수용)와 $q_-$(거부)이고, **전이표에 없는 경우에는 읽은 글자를 그대로 쓰고 머리를 움직이지 않고 $q_-$로 간다.** (1)과 (2)의 표에서 "읽은 글자", "쓰는 글자", "움직임"은 테이프 $1$, 테이프 $2$의 순서이다.

1. ($0^m 1^m$) 테이프가 $2$개인 다음 기계 $M_1$은 언어 $\{0^m 1^m : m \ge 0\}$을 $n + 2$ 시간 안에 결정한다.

   | 상태 | 읽은 글자 | 다음 상태 | 쓰는 글자 | 움직임 |
   |---|---|---|---|---|
   | $s$ | ${\blacktriangleright}, {\blacktriangleright}$ | $s$ | ${\blacktriangleright}, {\blacktriangleright}$ | $1, 0$ |
   | $s$ | $0, {\blacktriangleright}$ | $s$ | $0, {\blacktriangleright}$ | $1, 1$ |
   | $s$ | $0, \square$ | $s$ | $0, \square$ | $1, 1$ |
   | $s$ | $1, \square$ | $s'$ | $1, \square$ | $1, -1$ |
   | $s$ | $\square, {\blacktriangleright}$ | $q_+$ | $\square, {\blacktriangleright}$ | $0, 0$ |
   | $s'$ | $1, \square$ | $s'$ | $1, \square$ | $1, -1$ |
   | $s'$ | $\square, {\blacktriangleright}$ | $q_+$ | $\square, {\blacktriangleright}$ | $0, 0$ |

   수용할 때 멈춘 시각은 정확히 $n + 2$이다. $M_1$은 입력을 고치지 않고, 쓴 공간은 $n + 1$ 이하이다.
2. (두 테이프로 회문) 테이프가 $2$개인 다음 기계 $M_2$는 $\{0, 1\}$ 위의 회문 전체의 언어를 $3n + 4$ 시간 안에 결정한다.

   | 상태 | 읽은 글자 | 다음 상태 | 쓰는 글자 | 움직임 |
   |---|---|---|---|---|
   | $s$ | ${\blacktriangleright}, {\blacktriangleright}$ | $s$ | ${\blacktriangleright}, {\blacktriangleright}$ | $1, 1$ |
   | $s$ | $x, \square$ | $s$ | $x, x$ | $1, 1$ |
   | $s$ | $\square, \square$ | $s'$ | $\square, \square$ | $-1, 0$ |
   | $s'$ | $x, \square$ | $s'$ | $x, \square$ | $-1, 0$ |
   | $s'$ | ${\blacktriangleright}, \square$ | $s''$ | ${\blacktriangleright}, \square$ | $1, -1$ |
   | $s''$ | $x, x$ | $s''$ | $x, x$ | $1, -1$ |
   | $s''$ | $\square, {\blacktriangleright}$ | $q_+$ | $\square, {\blacktriangleright}$ | $0, 0$ |

   여기서 $x, x$는 두 테이프의 글자가 같다는 뜻이다. 수용할 때 멈춘 시각은 정확히 $3n + 4$이다. $M_2$는 입력을 고치지 않고, 멈출 때까지 쓴 공간은 $n + 2$이다.
3. (한 테이프로 회문) 테이프가 $1$개인 다음 기계 $M_3$은 $\{0, 1\}$ 위의 회문 전체의 언어를 $1 + \frac{(n+1)(n+2)}{2}$ 시간 안에 결정한다. 상태는 $s$, $e_0$, $e_1$, $f_0$, $f_1$, $g$, $q_+$, $q_-$이다.

   | 상태 | 읽은 글자 | 다음 상태 | 쓰는 글자 | 움직임 |
   |---|---|---|---|---|
   | $s$ | ${\blacktriangleright}$ | $s$ | ${\blacktriangleright}$ | $1$ |
   | $s$ | $x$ | $e_x$ | $\square$ | $1$ |
   | $s$ | $\square$ | $q_+$ | $\square$ | $0$ |
   | $e_x$ | $0$ | $e_x$ | $0$ | $1$ |
   | $e_x$ | $1$ | $e_x$ | $1$ | $1$ |
   | $e_x$ | $\square$ | $f_x$ | $\square$ | $-1$ |
   | $f_x$ | $x$ | $g$ | $\square$ | $-1$ |
   | $f_x$ | $\square$ | $q_+$ | $\square$ | $0$ |
   | $g$ | $x$ | $g$ | $x$ | $-1$ |
   | $g$ | $\square$ | $s$ | $\square$ | $1$ |

   수용할 때 멈춘 시각은 정확히 $1 + \frac{(n+1)(n+2)}{2}$이다.
4. (멈추지 않는 기계) 테이프가 $1$개이고 상태가 $s$, $h$, 멈춤 상태의 집합이 $\{h\}$인 기계 $M_4$가 상태 $s$에서 $1$을 읽으면 그대로 쓰고 움직이지 않고 $h$로 가며, ${\blacktriangleright}$, $0$, $\square$를 읽으면 그대로 쓰고 오른쪽으로 한 칸 가고 $s$에 머문다고 하자. $w$에 $1$이 나오고 첫 $1$이 $j$번째 글자이면 $M_4$는 시각 $j + 1$에 멈춘다. $w$에 $1$이 나오지 않으면 $M_4$는 멈추지 않는다.
5. ($\operatorname{DTIME}$) $\{0^m 1^m : m \ge 0\}$과 $\{0, 1\}$ 위의 회문 전체의 언어는 $\operatorname{DTIME}(n)$의 원소이다.
:::

:::english
Turing machines, transition tables and halting times are as in "Turing machine"; deciding within a time, accepting and rejecting, the number $u_i(t)$ of cells used, machines that do not change their input, and $\operatorname{DTIME}$ are as in "time and space of a Turing machine". Words are as in "languages and operations on languages", $\operatorname{rev}(w)$ is as in "reversal and homomorphisms", and a word $w$ with $\operatorname{rev}(w) = w$ is called a palindrome. The machines below have $\Gamma = \{\square, {\blacktriangleright}, 0, 1\}$, the input is a single word $w$ over $\{0, 1\}$, and $n = |w|$. The names of the states stand for distinct integers, and the initial state is $s$. The move $1$ is one cell to the right and $-1$ one cell to the left.

In the transition tables $x$ stands for both $0$ and $1$. The machines in (1), (2), (3) have the halting states $q_+$ (accepting) and $q_-$ (rejecting), and **in every case not listed in the table they write the letters they read, do not move, and go to $q_-$.** In the tables of (1) and (2), letters and moves are listed in the order tape $1$, tape $2$.

1. ($0^m 1^m$) The following machine $M_1$ with $2$ tapes decides the language $\{0^m 1^m : m \ge 0\}$ in time $n + 2$.

   | state | read | next state | write | move |
   |---|---|---|---|---|
   | $s$ | ${\blacktriangleright}, {\blacktriangleright}$ | $s$ | ${\blacktriangleright}, {\blacktriangleright}$ | $1, 0$ |
   | $s$ | $0, {\blacktriangleright}$ | $s$ | $0, {\blacktriangleright}$ | $1, 1$ |
   | $s$ | $0, \square$ | $s$ | $0, \square$ | $1, 1$ |
   | $s$ | $1, \square$ | $s'$ | $1, \square$ | $1, -1$ |
   | $s$ | $\square, {\blacktriangleright}$ | $q_+$ | $\square, {\blacktriangleright}$ | $0, 0$ |
   | $s'$ | $1, \square$ | $s'$ | $1, \square$ | $1, -1$ |
   | $s'$ | $\square, {\blacktriangleright}$ | $q_+$ | $\square, {\blacktriangleright}$ | $0, 0$ |

   When it accepts, the halting time is exactly $n + 2$. $M_1$ does not change its input, and the space used is at most $n + 1$.
2. (Palindromes with two tapes) The following machine $M_2$ with $2$ tapes decides the language of all palindromes over $\{0, 1\}$ in time $3n + 4$.

   | state | read | next state | write | move |
   |---|---|---|---|---|
   | $s$ | ${\blacktriangleright}, {\blacktriangleright}$ | $s$ | ${\blacktriangleright}, {\blacktriangleright}$ | $1, 1$ |
   | $s$ | $x, \square$ | $s$ | $x, x$ | $1, 1$ |
   | $s$ | $\square, \square$ | $s'$ | $\square, \square$ | $-1, 0$ |
   | $s'$ | $x, \square$ | $s'$ | $x, \square$ | $-1, 0$ |
   | $s'$ | ${\blacktriangleright}, \square$ | $s''$ | ${\blacktriangleright}, \square$ | $1, -1$ |
   | $s''$ | $x, x$ | $s''$ | $x, x$ | $1, -1$ |
   | $s''$ | $\square, {\blacktriangleright}$ | $q_+$ | $\square, {\blacktriangleright}$ | $0, 0$ |

   Here $x, x$ means that the letters on the two tapes are equal. When it accepts, the halting time is exactly $3n + 4$. $M_2$ does not change its input, and the space used until it halts is $n + 2$.
3. (Palindromes with one tape) The following machine $M_3$ with $1$ tape decides the language of all palindromes over $\{0, 1\}$ in time $1 + \frac{(n+1)(n+2)}{2}$. Its states are $s$, $e_0$, $e_1$, $f_0$, $f_1$, $g$, $q_+$, $q_-$.

   | state | read | next state | write | move |
   |---|---|---|---|---|
   | $s$ | ${\blacktriangleright}$ | $s$ | ${\blacktriangleright}$ | $1$ |
   | $s$ | $x$ | $e_x$ | $\square$ | $1$ |
   | $s$ | $\square$ | $q_+$ | $\square$ | $0$ |
   | $e_x$ | $0$ | $e_x$ | $0$ | $1$ |
   | $e_x$ | $1$ | $e_x$ | $1$ | $1$ |
   | $e_x$ | $\square$ | $f_x$ | $\square$ | $-1$ |
   | $f_x$ | $x$ | $g$ | $\square$ | $-1$ |
   | $f_x$ | $\square$ | $q_+$ | $\square$ | $0$ |
   | $g$ | $x$ | $g$ | $x$ | $-1$ |
   | $g$ | $\square$ | $s$ | $\square$ | $1$ |

   When it accepts, the halting time is exactly $1 + \frac{(n+1)(n+2)}{2}$.
4. (A machine that need not halt) Let $M_4$ be the machine with $1$ tape, states $s$, $h$ and set of halting states $\{h\}$ which, in state $s$, on reading $1$ writes it back, does not move and goes to $h$, and on reading ${\blacktriangleright}$, $0$ or $\square$ writes it back, moves one cell to the right and stays in $s$. If $1$ occurs in $w$ and its first occurrence is the $j$-th letter, $M_4$ halts at time $j + 1$. If $1$ does not occur in $w$, $M_4$ does not halt.
5. ($\operatorname{DTIME}$) $\{0^m 1^m : m \ge 0\}$ and the language of all palindromes over $\{0, 1\}$ belong to $\operatorname{DTIME}(n)$.
:::

## 직관

$0$의 개수와 $1$의 개수가 같은지 보려면 개수를 기억해야 합니다. 유한 개의 상태로는 아무리 큰 개수나 기억할 수 없고, 실제로 $a^n b^n$ 꼴의 단어 전체와 회문 전체는 [[languages-that-are-not-regular|정규언어가 아닙니다]]. 튜링 기계는 개수를 테이프 위에 둘 수 있습니다.

$M_1$은 개수를 글자로 적지 않고 테이프 $2$의 머리의 자리로 기억합니다. $0$을 읽을 때마다 그 머리를 오른쪽으로, $1$을 읽을 때마다 왼쪽으로 한 칸 옮깁니다. 입력이 끝나는 순간 머리가 왼쪽 끝에 와 있으면 개수가 같습니다. 테이프 $2$는 빈 자처럼 쓰입니다.

$M_2$는 세 번 훑습니다. 먼저 입력을 테이프 $2$에 베끼고, 테이프 $1$의 머리를 왼쪽 끝으로 되감고, 테이프 $1$은 앞에서부터, 테이프 $2$는 뒤에서부터 읽으며 견줍니다. 상태 $s$, $s'$, $s''$이 차례로 이 세 일입니다.

테이프가 하나인 $M_3$은 베껴 둘 곳이 없습니다. 그래서 첫 글자를 지우면서 그 글자를 상태의 첨자로 기억하고($e_0$ 또는 $e_1$), 오른쪽 끝까지 가서 마지막 글자가 같은지 보고 지운 뒤 돌아옵니다. 글자 둘을 지울 때마다 남은 단어를 왕복해야 하므로 걸음 수가 길이의 제곱쯤으로 늘어납니다.

$M_4$는 오른쪽으로 가며 $1$을 찾습니다. 찾으면 멈추지만, 없으면 빈칸을 끝없이 지나갑니다. 기계는 $1$이 앞으로도 나오지 않으리라는 것을 스스로 알지 못합니다.

## 증명

:::idea
기계마다 "이 시각의 상태와 머리의 자리는 이렇다"를 적고, 전이표의 한 줄이 그것을 다음 시각으로 넘긴다는 것을 본다. $M_3$은 양 끝을 지운 뒤 남은 단어에 같은 일을 하므로 길이에 대한 귀납법을 쓴다.
:::

:::hint
$M_1$에서 $w$의 맨 앞에 이어진 $0$의 개수를 $a$, 그 뒤에 이어진 $1$의 개수를 $b$라 하고, $a$걸음쯤 뒤와 그다음 $b$걸음쯤 뒤에 두 머리가 어디 있는지 적어 보자.
:::

:::hint
$M_3$이 한 번 왕복하고 상태 $s$로 돌아왔을 때 테이프에 남은 단어는 무엇이고, 거기까지 몇 걸음이 드는가?
:::

:::hint
$S(n) = \frac{(n+1)(n+2)}{2}$이면 $S(n) - S(n - 2) = 2n + 1$이다.
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 전이표의 줄과 표에 없는 경우의 규칙이 튜링 기계의 정의의 (가), (나)를 만족하는 것은 줄마다 볼 수 있다. ${\blacktriangleright}$를 읽는 줄은 ${\blacktriangleright}$를 쓰고 그 테이프에서 왼쪽으로 가지 않으며, 다른 글자를 읽은 테이프에 ${\blacktriangleright}$를 쓰는 줄은 없다. "시각 $t$에"는 "처음 배치에서 $t$걸음 뒤에"를 뜻한다. 아래에서 "두 머리가 $(i, j)$에 있다"는 테이프 $1$의 머리가 칸 $i$, 테이프 $2$의 머리가 칸 $j$에 있다는 뜻이다.

**(1)** $M_1$은 두 테이프에 늘 읽은 글자를 쓰므로 테이프 $1$은 $\operatorname{tape}(w)$, 테이프 $2$는 $\operatorname{tape}(\varepsilon)$ 그대로이다. $w$의 처음 $a$개 글자가 모두 $0$인 가장 큰 $a \le n$을 잡는다.

$0 \le j \le a$이면 시각 $j + 1$에 상태는 $s$이고 두 머리는 $(j + 1, j)$에 있다. $j$에 대한 [[mathematical-induction|귀납법]]이다. $j = 0$이면 첫 줄이다. $j < a$에서 성립하면 읽은 글자는 테이프 $1$에서 $0$, 테이프 $2$에서 ${\blacktriangleright}$($j = 0$) 또는 $\square$($j \ge 1$)이므로 둘째 줄이나 셋째 줄에 의해 $j + 1$에서 성립한다.

시각 $a + 1$에 두 머리는 $(a + 1, a)$에 있다. 다음 세 경우가 있다.
- $a = n$이면 테이프 $1$에서 $\square$를 읽는다. $n = 0$이면 테이프 $2$에서 ${\blacktriangleright}$를 읽으므로 시각 $2 = n + 2$에 수용하고, $w = \varepsilon = 0^0 1^0$이다. $n \ge 1$이면 테이프 $2$에서 $\square$를 읽고, $\square, \square$는 표에 없으므로 시각 $n + 2$에 거부한다. $w = 0^n$은 $n \ge 1$이면 $0^m 1^m$의 꼴이 아니다.
- $a < n$이고 $a = 0$이면 $1, {\blacktriangleright}$를 읽고, 이것은 표에 없으므로 시각 $2 \le n + 2$에 거부한다. $w$는 $1$로 시작하므로 $0^m 1^m$의 꼴이 아니다.
- $a < n$이고 $a \ge 1$이면 $w(a + 1) = 1$이다. $a < i \le a + b$인 모든 $i$에서 $w(i) = 1$인 가장 큰 $b \le n - a$를 잡으면 $b \ge 1$이다. $c$를 $a$와 $b$ 가운데 작거나 같은 쪽이라 하자. $1 \le i \le c$이면 시각 $a + 1 + i$에 상태는 $s'$이고 두 머리는 $(a + 1 + i, a - i)$에 있다. $i = 1$이면 넷째 줄이고, $i < c$에서 성립하면 $i < b$이므로 테이프 $1$에서 $1$을, $i < a$이므로 테이프 $2$에서 $\square$를 읽어 여섯째 줄에 의해 $i + 1$에서 성립한다.

  시각 $a + 1 + c$에 읽는 글자를 보자. 테이프 $1$의 글자는 $c < b$이면 $1$이고, $c = b$이면 $a + b = n$일 때 $\square$, $a + b < n$일 때 $0$이다. 테이프 $2$의 글자는 $c = a$이면 ${\blacktriangleright}$, $c < a$이면 $\square$이다. $1, \square$는 $c < b$이고 $c < a$일 때이므로 나오지 않는다. 따라서 다음 걸음에 멈추고, 수용하는 것은 정확히 $\square, {\blacktriangleright}$를 읽을 때, 곧 $c = a = b$이고 $a + b = n$일 때이다. 이때 $w = 0^a 1^a$이다. 거꾸로 $w = 0^m 1^m$이고 $m \ge 1$이면 $a = b = m$이고 $a + b = n$이므로 수용된다. 멈춘 시각은 $a + c + 2 \le a + b + 2 \le n + 2$이고, 수용할 때는 $2a + 2 = n + 2$이다.

표에서 테이프 $1$의 글자가 $\square$인 줄과 표에 없는 경우에는 테이프 $1$의 머리가 움직이지 않으므로 $M_1$은 입력을 고치지 않는다. 테이프 $2$의 머리의 자리는 늘 $a \le n$ 이하이므로 쓴 공간은 $n + 1$ 이하이다.

**(2)** 테이프 $1$에는 늘 읽은 글자를 쓰므로 테이프 $1$은 그대로이다. 멈출 때까지의 계산은 다음 세 부분이다.

*베끼기.* $0 \le j \le n$이면 시각 $j + 1$에 상태는 $s$, 두 머리는 $(j + 1, j + 1)$에 있고 테이프 $2$는 단어 $w(1) \cdots w(j)$를 적은 테이프이다. $j = 0$이면 첫 줄이고, $j < n$에서 성립하면 $w(j + 1), \square$를 읽으므로 둘째 줄에 의해 $j + 1$에서 성립한다.

*되감기.* 시각 $n + 1$에 $\square, \square$를 읽으므로 시각 $n + 2$에 상태는 $s'$, 두 머리는 $(n, n + 1)$에 있다. 테이프 $2$는 $\operatorname{tape}(w)$이다. 테이프 $2$의 머리는 칸 $n + 1$에서 $\square$를 읽으며 머물고, 테이프 $1$의 머리는 넷째 줄에 의해 $n$걸음에 칸 $0$으로 간다. 시각 $2n + 2$에 ${\blacktriangleright}, \square$를 읽으므로 시각 $2n + 3$에 상태는 $s''$, 두 머리는 $(1, n)$에 있다.

*견주기.* $0 \le j \le n$이고 $1 \le i \le j$인 모든 $i$에서 $w(i) = w(n + 1 - i)$이면, 시각 $2n + 3 + j$에 상태는 $s''$이고 두 머리는 $(j + 1, n - j)$에 있다. 이것도 $j$에 대한 귀납법이다. $j < n$이면 읽는 글자가 $w(j + 1), w(n - j)$이므로 둘이 같을 때 여섯째 줄에 의해 다음 $j$로 넘어간다.

$w$가 회문이면 뒤집기의 정의에 의해 $1 \le i \le n$인 모든 $i$에서 $w(i) = w(n + 1 - i)$이다. 그러면 시각 $3n + 3$에 두 머리가 $(n + 1, 0)$에 있어 $\square, {\blacktriangleright}$를 읽고 시각 $3n + 4$에 수용한다. $w$가 회문이 아니면 $w(j + 1) \ne w(n - j)$인 가장 작은 $j \ge 0$이 있고 $j < n$이다. 시각 $2n + 3 + j$에 읽는 두 글자는 $0$과 $1$ 가운데 서로 다른 둘이므로 표에 없고, 시각 $2n + 4 + j \le 3n + 3$에 거부한다.

테이프 $1$에서 $\square$를 읽을 때 테이프 $1$의 머리는 왼쪽으로 가거나 움직이지 않으므로 $M_2$는 입력을 고치지 않는다. 테이프 $2$의 머리의 자리 가운데 가장 큰 것은 $n + 1$이므로 쓴 공간은 $n + 2$이다.

**(3)** $S(n) = \frac{(n+1)(n+2)}{2}$라 하자. 이웃한 두 정수의 곱은 짝수이므로 $S(n)$은 정수이고, $S(0) = 1$, $S(1) = 3$이며 $n \ge 2$이면
$$
\begin{aligned}
S(n) &- S(n - 2) \\
&= \frac{(n^2 + 3n + 2) - (n^2 - n)}{2} \\
&= 2n + 1
\end{aligned}
$$
이다. 특히 $S(n - 2) \le S(n)$이다. 다음 (a)를 보이면 된다.

(a) 상태가 $s$, 머리가 칸 $p \ge 1$에 있고, 칸 $p, p + 1, \dots, p + n - 1$에 길이가 $n$인 단어 $w \in \{0, 1\}^*$의 글자가 차례로 있고 칸 $p + n$에 $\square$가 있는 배치에서 $M_3$을 시작한다. $w$가 회문이면 정확히 $S(n)$걸음 뒤에 $q_+$로 멈추고, 회문이 아니면 $S(n)$걸음 안에 $q_-$로 멈춘다.

처음 배치에서 한 걸음 뒤의 배치는 $p = 1$인 이 꼴이므로 (a)에서 (3)이 나온다. (a)를 $n$에 대한 강한 [[mathematical-induction|귀납법]]으로 보인다.

$n = 0$이면 $\square$를 읽어 $1$걸음에 수용하고, $\varepsilon$은 회문이다. $n = 1$이면 $w = x$를 지우고 칸 $p + 1$로 가서 $\square$를 읽고 칸 $p$로 돌아와 상태 $f_x$에서 $\square$를 읽고 수용한다. 모두 $3$걸음이고 $x$는 회문이다.

$n \ge 2$이고 $n$보다 작은 길이에서 (a)가 성립한다고 하자. $x = w(1)$, $y = w(n)$이라 하자. 첫 걸음에 칸 $p$를 $\square$로 바꾸고 상태 $e_x$로 칸 $p + 1$에 간다. $n - 1$걸음에 칸 $p + n$으로 가고, 한 걸음에 상태 $f_x$로 칸 $p + n - 1$에 온다. 여기까지 $n + 1$걸음이다. $n \ge 2$이므로 이 칸은 지운 칸 $p$가 아니고 글자는 $y$이다.

$y \ne x$이면 $w$는 회문이 아니고, $f_x$에서 $x$가 아닌 $0$ 또는 $1$을 읽는 경우는 표에 없으므로 $n + 2$걸음에 거부한다. $n + 2 \le S(n)$이다.

$y = x$이면 그 칸을 $\square$로 바꾸고 상태 $g$로 칸 $p + n - 2$에 간다. 여기까지 $n + 2$걸음이다. 칸 $p + n - 2$부터 칸 $p + 1$까지의 $n - 2$칸에는 $0$ 또는 $1$이 있으므로 $n - 2$걸음에 이들을 지나 칸 $p$에 이르고($n = 2$이면 이미 칸 $p$에 있다), $\square$를 읽어 한 걸음에 상태 $s$로 칸 $p + 1$에 간다. 모두 $(n + 2) + (n - 2) + 1 = 2n + 1$걸음이다. 이제 칸 $p + 1, \dots, p + n - 2$에 길이 $n - 2$인 단어 $w' = w(2) \cdots w(n - 1)$이 있고 칸 $p + n - 1$에 $\square$가 있다. $w(1) = w(n)$이므로 $w$가 회문인 것은 $2 \le i \le n - 1$인 모든 $i$에서 $w(i) = w(n + 1 - i)$인 것, 곧 $w'$이 회문인 것과 같다. 귀납 가정에 의해 $w$가 회문이면 정확히 $2n + 1 + S(n - 2) = S(n)$걸음 뒤에 $q_+$로, 아니면 $S(n)$걸음 안에 $q_-$로 멈춘다.

**(4)** $M_4$는 글자를 바꾸지 않는다. 시각 $t \ge 1$에 대하여, $1 \le i < t$인 모든 칸 $i$의 글자가 $1$이 아니면 시각 $t$에 상태는 $s$이고 머리는 칸 $t$에 있다. $t = 1$이면 첫 걸음이고, $t$에서 성립하고 칸 $t$의 글자도 $1$이 아니면 $t + 1$에서 성립한다. 첫 $1$이 칸 $j$에 있으면 시각 $j$에 상태 $s$로 $1$을 읽고 시각 $j + 1$에 멈춘다. $1$이 없으면 모든 시각에 상태가 $s$이므로 멈추지 않는다.

**(5)** $n + 2 \le 2n + 2$이고 $3n + 4 \le 4n + 4$이므로 (1)과 (2)의 기계와 $C = 2$, $C = 4$가 정의를 만족한다.
:::

## 예시와 반례

:::example[M₁ 의 계산]
입력 $0011$에서 $M_1$의 계산은 다음과 같습니다.

| 시각 | 상태 | 머리 $1$이 읽는 글자 | 머리 $2$의 자리 |
|---|---|---|---|
| $0$ | $s$ | ${\blacktriangleright}$ | $0$ |
| $1$ | $s$ | $0$ | $0$ |
| $2$ | $s$ | $0$ | $1$ |
| $3$ | $s$ | $1$ | $2$ |
| $4$ | $s'$ | $1$ | $1$ |
| $5$ | $s'$ | $\square$ | $0$ |
| $6$ | $q_+$ | $\square$ | $0$ |

멈춘 시각은 $6 = n + 2$이고 테이프 $2$에서 쓴 칸은 칸 $0, 1, 2$의 $3$개입니다. 입력 $011$이면 시각 $3$에 상태 $s'$으로 머리 $1$이 둘째 $1$을 읽고 머리 $2$가 칸 $0$에 와 있습니다. $1, {\blacktriangleright}$는 표에 없으므로 시각 $4$에 거부합니다.
:::

:::example[M₃ 의 계산]
입력 $010$에서 $M_3$은 다음과 같이 움직입니다. 대괄호가 머리가 있는 칸이고, 시각 $0$과 $3$은 줄였습니다.

| 시각 | 상태 | 칸 $0$부터의 테이프 |
|---|---|---|
| $1$ | $s$ | ${\blacktriangleright} [0]\, 1\, 0$ |
| $2$ | $e_0$ | ${\blacktriangleright} \square\, [1]\, 0$ |
| $4$ | $e_0$ | ${\blacktriangleright} \square\, 1\, 0\, [\square]$ |
| $5$ | $f_0$ | ${\blacktriangleright} \square\, 1\, [0]$ |
| $6$ | $g$ | ${\blacktriangleright} \square\, [1]$ |
| $7$ | $g$ | ${\blacktriangleright} [\square]\, 1$ |
| $8$ | $s$ | ${\blacktriangleright} \square\, [1]$ |
| $9$ | $e_1$ | ${\blacktriangleright} \square\, \square\, [\square]$ |
| $10$ | $f_1$ | ${\blacktriangleright} \square\, [\square]$ |
| $11$ | $q_+$ | ${\blacktriangleright} \square\, [\square]$ |

$1 + \frac{4 \cdot 5}{2} = 11$과 맞습니다. 길이가 $10$인 회문이면 $M_3$은 $1 + \frac{11 \cdot 12}{2} = 67$걸음, $M_2$는 $34$걸음이 듭니다.
:::

:::counterexample[돌아올 때 빈칸이 아니라 왼쪽 끝을 찾으면]
$M_3$의 마지막 줄을 "$g$에서 $\square$를 읽으면 왼쪽으로 한 칸 가고 $g$에 머물며, ${\blacktriangleright}$를 읽으면 오른쪽으로 한 칸 가고 $s$로 간다"로 바꾸어 봅시다. 입력 $0010$은 회문이 아닙니다. 한 번 왕복하면 테이프가 ${\blacktriangleright} \square\, 0\, 1\, \square$가 되고, 바뀐 기계는 상태 $s$로 칸 $1$에 갑니다. 거기서 $\square$를 읽으므로 $q_+$로 가서 잘못 수용합니다. 원래 기계는 방금 지운 빈칸에서 돌아서므로 남은 단어의 첫 글자로 갑니다.
:::

:::counterexample[M₄ 는 언어를 결정하지 않는다]
$M_4$의 $h$를 수용 상태로 부르고, 전이표에 나오지 않는 거부 상태를 하나 더 두어 봅시다. 그래도 이 기계는 $1$이 나오는 단어 전체의 언어를 결정하지 않습니다. 입력 $00$에서 거부하지 않고 끝없이 오른쪽으로 가기 때문입니다. 상태 $s$에서 $\square$를 읽을 때 거부 상태로 가도록 고치면 $n + 2$ 시간 안에 결정합니다.
:::

## 확인 질문

:::check[M₁ 의 전이표에서 "상태 s 에서 1, ▶ 를 읽으면 s′ 으로 가고 움직임은 1, 0"과 "상태 s′ 에서 1, ▶ 를 읽으면 s′ 에 머물고 움직임은 1, 0"을 더하면 어떤 언어를 결정하게 될까요? 글자는 그대로 씁니다.]
머리 $2$가 왼쪽 끝에 이른 뒤에도 $1$이 더 나오는 것을 받아들이게 됩니다. 그래서 $0^a 1^b$이고 $b \ge a$인 단어 전체의 언어를 결정합니다. $a = 0$인 단어 $1^b$도 들어갑니다. $1$ 뒤에 $0$이 나오면 $s'$에서 $0$을 읽는 줄이 없으므로 여전히 거부합니다.
:::

:::check[입력 0110 에서 M₂ 와 M₃ 은 각각 몇 걸음 만에 멈출까요?]
$0110$은 회문이고 $n = 4$입니다. $M_2$는 $3 \cdot 4 + 4 = 16$걸음, $M_3$은 $1 + \frac{5 \cdot 6}{2} = 16$걸음입니다. 이 길이에서는 같고, 더 긴 회문에서는 $M_2$가 적게 듭니다.
:::
