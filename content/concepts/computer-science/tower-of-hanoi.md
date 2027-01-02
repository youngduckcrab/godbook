---
title: 하노이의 탑
title_en: The Tower of Hanoi
aliases: [하노이 탑, 하노이의 탑의 최소 이동 횟수, 원판 옮기기, Tower of Hanoi, Towers of Hanoi]
kind: theorem
field: computer-science
msc: ["68W40", "00A08"]
level: undergrad
summary: 크기가 다른 원판 n 개를 세 기둥 가운데 하나에서 다른 하나로 옮기는 방법을 재귀로 적고, 이동이 2의 n제곱보다 하나 적다는 것, 어떤 방법도 그보다 적게는 옮길 수 없다는 것, 그 횟수로 옮기는 방법이 하나뿐이라는 것을 증명한다.
requires: [function, adding-or-removing-an-element, algorithm-and-step-count, mathematical-induction, prime-number, well-ordering-principle, power-of-a-real-number]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "1.3절 Tower of Hanoi, p.24–26 (Figure 1.4 의 재귀와 T(n) 은 p.26); 1장 연습문제 1, p.44–45; 5.3절 Representations and Examples, p.194"
    checked: original
    note: "재귀로 옮기는 방법과 식 T(0) = 0, T(n) = 2T(n − 1) + 1, T(n) = 2^n − 1 이 출처의 것이다. 상태를 함수로 적은 것, 하한 (3)과 유일성 (4)의 진술과 증명은 이 사이트가 적은 것이다. 출처의 5.3절(p.194)은 원판이 넷일 때의 상태를 꼭짓점으로 하는 그래프를 그림으로 보인다. 예시 '원판 예순네 개'의 횟수 2^64 − 1 과 1초에 하나씩 옮길 때의 약 5850억 년은 p.26 에 있고, 역사 절은 p.24 를 따른다. 연습문제 1 은 재귀가 아닌 네 방법이 재귀와 똑같은 차례로 원판을 옮긴다는 것을 보이게 한다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Recurrence Equations 의 Exercises, source/s_recurrence_exercises.ptx:94–98; 활동지 source/worksheets/induction.ptx:105–116; 읽기 문제 source/s_induction_proofs.ptx:154–216"
    checked: original
    note: "출처는 가장 적은 이동 횟수를 구하는 문제로 낸다. 활동지의 풀이는 옮기는 방법에서 식 t(n) = 2t(n − 1) + 1 을 얻고, 읽기 문제는 이 식에서 t(n) = 2^n − 1 임을 귀납법으로 보이게 한다((2)). 더 적게 옮길 수 없다는 쪽은 이 항목의 (3)이 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 0$이 정수라 하자. 크기가 서로 다른 원판 $n$개에 작은 것부터 $1, \dots, n$의 번호를, 기둥 세 개에 $1, 2, 3$의 번호를 붙인다.

**상태와 이동.** [[function|함수]] $p : \{1, \dots, n\} \to \{1, 2, 3\}$을 **상태**라 하고, $p(k)$를 원판 $k$가 있는 기둥으로 읽는다. 한 기둥의 원판은 늘 큰 것이 아래에 놓인 것으로 본다. 모든 원판이 기둥 $g$에 있는 상태를 $[g]_n$으로 쓴다. 원판 $k$와 서로 다른 기둥 $g$, $h$를 묶은 $(k, g, h)$를 **이동**이라 한다. 상태 $p$에서 이동 $(k, g, h)$를 **할 수 있다**는 것은 정확히 $p(k) = g$이고 $i < k$인 모든 원판 $i$에서 $p(i) \ne g$, $p(i) \ne h$일 때이다. 그때 이동한 뒤의 상태는 원판 $k$의 값만 $h$로 바꾼 것이다.

상태 $p$에서 차례로 할 수 있는 이동들을 늘어놓은 것을 $p$에서 시작하는 **이동의 열**이라 하고, 모두 마친 뒤의 상태가 $p'$이면 $p$를 $p'$으로 **옮긴다**고 한다. 이동이 하나도 없는 열은 $p$를 $p$로 옮긴다.

서로 다른 기둥 $g$, $h$에 대하여 나머지 한 기둥을 $e$라 하고, [[algorithm-and-step-count|알고리즘과 걸음 수]]의 (4)(크기에 대한 재귀)에 의해 이동의 열 $\mathrm{hanoi}_n(g, h)$를 다음으로 정한다. $\mathrm{hanoi}_0(g, h)$는 이동이 없는 열이고, $n \ge 1$이면
$$
\begin{aligned}
&\mathrm{hanoi}_{n-1}(g, e), \\
&(n, g, h), \\
&\mathrm{hanoi}_{n-1}(e, h)
\end{aligned}
$$
을 차례로 이어 붙인 것이다.

다음이 성립한다. $g$, $h$는 서로 다른 기둥이다.

1. (정당성) $\mathrm{hanoi}_n(g, h)$는 $[g]_n$에서 시작하는 이동의 열이고 $[g]_n$을 $[h]_n$으로 옮긴다.
2. (이동의 횟수) $\mathrm{hanoi}_n(g, h)$의 이동이 $H(n)$개라 하면 $H(0) = 0$이고 $n \ge 1$에서 $H(n) = 2H(n-1) + 1$이며, $H(n) = 2^n - 1$이다.
3. (더 적게는 안 된다) $[g]_n$을 $[h]_n$으로 옮기는 이동의 열에는 이동이 $2^n - 1$개 이상 있다.
4. (하나뿐이다) $[g]_n$을 $[h]_n$으로 옮기고 이동이 정확히 $2^n - 1$개인 열은 $\mathrm{hanoi}_n(g, h)$뿐이다.
:::

:::english
Let $n \ge 0$ be an integer. Number $n$ disks of different sizes $1, \dots, n$ from the smallest up, and number three pegs $1, 2, 3$.

**States and moves.** A function $p : \{1, \dots, n\} \to \{1, 2, 3\}$ is called a **state**, and $p(k)$ is read as the peg on which disk $k$ lies. The disks on one peg are always regarded as stacked with larger disks below. The state in which all disks are on peg $g$ is written $[g]_n$. A triple $(k, g, h)$ consisting of a disk $k$ and two different pegs $g$, $h$ is called a **move**. The move $(k, g, h)$ is **possible** in the state $p$ exactly when $p(k) = g$ and $p(i) \ne g$, $p(i) \ne h$ for all disks $i < k$. The state after the move is obtained by changing only the value at disk $k$ to $h$.

A list of moves that can be performed one after another starting in the state $p$ is called a **sequence of moves** starting from $p$; if $p'$ is the state after all of them, we say that it **takes** $p$ to $p'$. The sequence with no moves takes $p$ to $p$.

For different pegs $g$, $h$ let $e$ be the remaining peg, and define the sequence of moves $\mathrm{hanoi}_n(g, h)$ by recursion on size (statement (4) of the entry on algorithms and counting steps) as follows. The sequence $\mathrm{hanoi}_0(g, h)$ has no moves, and for $n \ge 1$ the sequence is the concatenation, in this order, of
$$
\begin{aligned}
&\mathrm{hanoi}_{n-1}(g, e), \\
&(n, g, h), \\
&\mathrm{hanoi}_{n-1}(e, h).
\end{aligned}
$$

The following hold, where $g$, $h$ are different pegs.

1. (Correctness) $\mathrm{hanoi}_n(g, h)$ is a sequence of moves starting from $[g]_n$ and takes $[g]_n$ to $[h]_n$.
2. (Number of moves) If $H(n)$ is the number of moves in $\mathrm{hanoi}_n(g, h)$, then $H(0) = 0$, $H(n) = 2H(n-1) + 1$ for $n \ge 1$, and $H(n) = 2^n - 1$.
3. (Fewer is impossible) Every sequence of moves that takes $[g]_n$ to $[h]_n$ has at least $2^n - 1$ moves.
4. (Only one) The only sequence that takes $[g]_n$ to $[h]_n$ with exactly $2^n - 1$ moves is $\mathrm{hanoi}_n(g, h)$.
:::

## 직관

원판 세 개를 기둥 $1$에서 기둥 $3$으로 옮겨 봅시다. 한 번에 하나씩만 옮기고, 큰 원판을 작은 원판 위에 놓을 수 없습니다. 가장 큰 원판 $3$을 언젠가는 옮겨야 하는데, 그러려면 위에 있는 두 개가 비켜야 하고 도착할 기둥 $3$도 비어 있어야 합니다. 그래서 작은 두 개는 모두 기둥 $2$에 가 있어야 합니다. 두 개를 기둥 $2$로 옮기는 일은 같은 문제의 작은 판입니다. 그 일을 마친 뒤 원판 $3$을 옮기고, 작은 두 개를 다시 그 위로 옮깁니다.

이사할 때 장롱을 옮기려고 작은 짐을 잠시 다른 방에 두었다가 도로 가져오는 것과 같습니다. 작은 짐을 두 번 옮기므로 식에 $2H(n-1)$이 나오고, 장롱을 한 번 옮기므로 $1$이 더해집니다. 원판이 하나 늘 때마다 횟수가 두 배가 되고 하나가 더 붙어 $0, 1, 3, 7, 15, 31$로 커집니다.

같은 관찰이 하한도 줍니다. 방금 말한 것은 좋은 방법을 고른 이야기가 아니라 **어떤 방법이든** 겪는 일입니다. 큰 원판이 처음 움직이는 순간 나머지는 모두 한 기둥에 모여 있어야 하고, 마지막으로 움직인 직후에도 그렇습니다. 그 앞과 뒤에서 작은 원판들을 한 기둥에서 다른 기둥으로 통째로 옮겨야 합니다.

이렇게 큰 문제의 답을 작은 문제의 답으로 적는 방법을 재귀라 합니다. 작은 문제가 어떻게 풀리는지 끝까지 따라가지 않아도, 작은 문제의 답이 맞다면 큰 문제의 답도 맞다는 것만 보이면 됩니다.

:::figure{name="tower-of-hanoi" alt="세 기둥과 원판 세 개. 네 번째 이동을 마친 상태로, 원판 1과 2는 기둥 2에, 방금 기둥 1에서 옮긴 원판 3은 기둥 3에 있다. 아래에는 일곱 번의 이동을 나타내는 막대가 있고 가운데 막대가 가장 높다."}
$\mathrm{hanoi}_n(1, 3)$을 처음부터 정한 횟수만큼 한 뒤의 상태입니다. 굵은 주황 원판이 방금 움직인 것이고, 점선은 그 원판이 있던 자리입니다. 아래의 막대는 이동을 차례로 늘어놓은 것이며 높이는 움직이는 원판의 번호입니다. 가장 높은 막대 하나의 양쪽에 원판 $n - 1$개를 옮기는 같은 모양이 하나씩 있는 것이 $H(n) = 2H(n-1) + 1$입니다. 이동한 횟수를 $2^n - 1$보다 크게 두면 끝난 상태를 보입니다.
:::

## 증명

:::idea
원판 $n$은 다른 원판의 이동을 막지 않는다. 그래서 작은 $n - 1$개만 움직이는 동안은 원판이 $n - 1$개인 문제와 똑같다. 하한은 원판 $n$이 처음 움직이기 전과 마지막으로 움직인 뒤에 각각 작은 $n - 1$개가 통째로 옮겨진다는 데서 나온다.
:::

:::hint
원판 $n$이 기둥 $g$에서 $h'$으로 움직이는 순간, 나머지 원판들이 어느 기둥에 있을 수 있는지 적어 본다.
:::

:::hint
하한에서 원판 $n$은 여러 번 움직일 수 있고, 처음 움직일 때 목표가 아닌 기둥으로 갈 수도 있다. 처음과 마지막 움직임만 보면 그래도 충분하다.
:::

:::proof
정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 것을 쓴다. 이동이 $u$개인 열 뒤에 $v$개인 열을 이어 붙이면 이동이 $u + v$개인 열이 된다. 재귀의 크기는 $(n, g, h)$의 크기를 $n$으로 잡은 것이고, $\mathrm{hanoi}_n(g, h)$는 크기가 $n - 1$인 두 입력의 값으로 정해진다.

**원판 $n$을 가만히 두기.** $n \ge 1$이고 $p$가 원판 $n$개의 상태라 하자. $p$를 $\{1, \dots, n-1\}$로 [[adding-or-removing-an-element|제한]]한 상태를 $p^-$로 쓴다. $k < n$이면, $p$에서 $(k, g, h)$를 할 수 있다는 조건은 $k$ 이하인 원판만 말하므로 $p^-$에서 할 수 있다는 조건과 같고, 이동한 뒤의 상태를 제한한 것은 $p^-$에서 이동한 뒤의 상태이다. 따라서 원판 $n$의 이동이 없는 열은, $p$에서 시작하는 이동의 열인 것과 $p^-$에서 시작하는 이동의 열인 것이 같다. 이것을 (가)라 하자.

**(1)과 (2)** $n$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $n = 0$이면 상태는 공집합인 함수 하나뿐이므로 $[g]_0 = [h]_0$이고, 이동이 없는 열이 옮긴다. $H(0) = 0 = 2^0 - 1$이다.

$n \ge 1$이고 $n - 1$에서 참이라 하자. (가)와 귀납 가정에 의해 $\mathrm{hanoi}_{n-1}(g, e)$는 $[g]_n$에서 시작하여 원판 $n$은 $g$에, 나머지는 모두 $e$에 있는 상태로 옮긴다. $e$는 $g$도 $h$도 아니므로 여기서 $(n, g, h)$를 할 수 있고, 그 뒤에는 원판 $n$이 $h$에, 나머지가 $e$에 있다. 다시 (가)와 귀납 가정에 의해 $\mathrm{hanoi}_{n-1}(e, h)$는 이 상태를 $[h]_n$으로 옮긴다. 이동의 개수는 귀납 가정에 의해 기둥에 상관없이
$$
\begin{aligned}
&H(n-1) + 1 + H(n-1) \\
&\quad = 2(2^{n-1} - 1) + 1 = 2^n - 1
\end{aligned}
$$
이다.

**(3)과 (4)** $n$에 대한 귀납법을 쓴다. $n = 0$이면 이동의 개수는 $0$ 이상이고, $0$개인 열은 $\mathrm{hanoi}_0(g, h)$뿐이다.

$n \ge 1$이고 $n - 1$에서 (3), (4)가 참이라 하자. $[g]_n$을 $[h]_n$으로 옮기는 이동의 열을 잡고 그 길이를 $m$이라 하자. 원판 $n$의 자리가 $g$에서 $h$로 바뀌므로 원판 $n$의 이동이 적어도 하나 있다. 그 가운데 처음 것이 $s$번째, 마지막 것이 $t$번째 이동이라 하자. $1 \le s \le t \le m$이다.

$s$번째 이동은 원판 $n$을 $g$에서 어떤 기둥 $h' \ne g$로 옮긴다. 이것을 할 수 있으므로 $n$보다 작은 원판은 그 직전에 모두 $g$도 $h'$도 아닌 기둥 $e'$에 있다. 그 전의 $s - 1$개의 이동에는 원판 $n$의 이동이 없으므로, (가)에 의해 그것들은 $[g]_{n-1}$을 $[e']_{n-1}$으로 옮긴다. $e' \ne g$이므로 귀납 가정에 의해 $s - 1 \ge 2^{n-1} - 1$이다.

$t$번째 이동은 원판 $n$을 어떤 기둥 $g'' \ne h$에서 $h$로 옮긴다. 그 뒤로 원판 $n$은 움직이지 않고 마지막에 $h$에 있기 때문이다. 이것을 할 수 있으므로 $n$보다 작은 원판은 그때 모두 $g''$도 $h$도 아닌 기둥 $e''$에 있고, 나머지 $m - t$개의 이동은 (가)에 의해 $[e'']_{n-1}$을 $[h]_{n-1}$로 옮긴다. $e'' \ne h$이므로 $m - t \ge 2^{n-1} - 1$이다. 따라서
$$
\begin{aligned}
m &= (s - 1) + (t - s + 1) \\
&\quad + (m - t) \\
&\ge 2(2^{n-1} - 1) + 1 = 2^n - 1
\end{aligned}
$$
이다. 이것이 (3)이다.

$m = 2^n - 1$이면 세 부등식 $s - 1 \ge 2^{n-1} - 1$, $t - s + 1 \ge 1$, $m - t \ge 2^{n-1} - 1$이 모두 등식이다. $t = s$이므로 원판 $n$은 한 번만 움직이고, 그 이동은 $(n, g, h)$이다. 그래서 $e'$과 $e''$은 둘 다 $g$도 $h$도 아닌 기둥 $e$이다. 앞부분은 $[g]_{n-1}$을 $[e]_{n-1}$으로, 뒷부분은 $[e]_{n-1}$을 $[h]_{n-1}$로 옮기고 이동이 $2^{n-1} - 1$개씩이므로, 귀납 가정에 의해 각각 $\mathrm{hanoi}_{n-1}(g, e)$와 $\mathrm{hanoi}_{n-1}(e, h)$이다. 따라서 이 열은 $\mathrm{hanoi}_n(g, h)$이다.
:::

## 예시와 반례

:::example[원판 세 개를 기둥 1에서 기둥 3으로]
$\mathrm{hanoi}_3(1, 3)$은 $\mathrm{hanoi}_2(1, 2)$, $(3, 1, 3)$, $\mathrm{hanoi}_2(2, 3)$입니다. 끝까지 풀면 이동이 일곱 번입니다. 기둥의 칸에는 그때 있는 원판의 번호를 적습니다.

| | 원판 | 기둥 1 | 기둥 2 | 기둥 3 |
|---|---|---|---|---|
| 처음 | | 1 2 3 | | |
| 1 | 1 | 2 3 | | 1 |
| 2 | 2 | 3 | 2 | 1 |
| 3 | 1 | 3 | 1 2 | |
| 4 | 3 | | 1 2 | 3 |
| 5 | 1 | 1 | 2 | 3 |
| 6 | 2 | 1 | | 2 3 |
| 7 | 1 | | | 1 2 3 |

첫째 이동이 원판 $1$을 목표인 기둥 $3$으로 보내는 것이 눈에 띕니다. 작은 두 개가 먼저 기둥 $2$로 가야 하고, 그러려면 가장 작은 것이 기둥 $3$으로 비켜야 하기 때문입니다.
:::

:::example[원판 예순네 개]
$H(64) = 2^{64} - 1 = 18446744073709551615$입니다. 1초에 하나씩 쉬지 않고 옮겨도 $5$천억 년이 넘게 걸립니다. $2^{64}$은 $1.8 \times 10^{19}$보다 크고 1년은 $3.2 \times 10^7$초보다 짧으므로, 햇수는 $(1.8 \div 3.2) \times 10^{12} = 5.625 \times 10^{11}$보다 큽니다. (3)에 의해 더 좋은 방법을 찾아도 소용이 없습니다.
:::

:::counterexample[목표가 아닌 기둥에 들르는 방법]
원판이 하나일 때 $(1, 1, 2)$, $(1, 2, 3)$도 $[1]_1$을 $[3]_1$으로 옮기지만 이동이 두 번이어서 $2^1 - 1 = 1$보다 많습니다. 할 수 있는 이동만 이어 간다고 해서 가장 짧은 방법이 되는 것은 아닙니다. 증명에서 $s < t$인 경우가 이런 열입니다.
:::

:::counterexample[기둥이 네 개이면 하한이 성립하지 않는 예]
기둥이 넷이면 원판 세 개를 다섯 번에 옮길 수 있습니다. $(1, 1, 2)$, $(2, 1, 3)$, $(3, 1, 4)$, $(2, 3, 4)$, $(1, 2, 4)$입니다. $2^3 - 1 = 7$보다 적습니다. 증명은 큰 원판이 움직일 때 나머지가 갈 수 있는 기둥이 **하나**뿐이라는 데 기대는데, 기둥이 넷이면 둘이 됩니다.
:::

## 역사와 맥락

Erickson 의 책은 프랑스의 교사이자 수학 놀이 연구자인 Édouard Lucas 가 1883년에 N. Claus (de Siam)이라는 필명으로 이 놀이를 실제 장난감으로 처음 내놓았다고 적고 있습니다. 예순네 개의 원판을 다 옮기면 세상이 끝난다는 이야기는 이듬해 Henri de Parville 이 소개한 것이라고 합니다.

## 확인 질문

:::check[원판이 다섯 개일 때 가장 큰 원판은 $\mathrm{hanoi}_5(1, 3)$의 몇 번째 이동에서 움직입니까?]
앞에 $\mathrm{hanoi}_4(1, 2)$가 있고 (2)에 의해 이동이 $2^4 - 1 = 15$개이므로 $16$번째입니다. 전체가 $31$번이므로 한가운데입니다.
:::

:::check[두 원판 $1$, $2$가 각각 기둥 $2$와 기둥 $1$에 있습니다. 원판 $2$를 기둥 $3$으로 바로 옮길 수 있습니까? 기둥 $2$로는 어떻습니까?]
기둥 $3$으로는 옮길 수 있습니다. 작은 원판 $1$이 떠나는 기둥 $1$에도, 도착하는 기둥 $3$에도 없기 때문입니다. 기둥 $2$로는 안 됩니다. 도착하는 기둥에 더 작은 원판 $1$이 있습니다.
:::
