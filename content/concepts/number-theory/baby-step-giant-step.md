---
title: 아기걸음–거인걸음
title_en: Baby-Step Giant-Step
aliases: [아기걸음 거인걸음 방법, 이산로그 구하기, BSGS, baby-step giant-step algorithm, Shanks's algorithm for discrete logarithms]
kind: method
field: number-theory
msc: ["11Y16", "20K01", "11A07"]
level: undergrad
summary: 유한 아벨군에서 k·B = P 인 정수 k 를 구할 때, 제곱이 B 의 위수 이상인 자연수 s 를 잡아 B 의 배수 s 개를 적어 두고 P 에서 s·B 를 거듭 빼며 견주는 절차이다. 해가 있으면 가장 작은 0 이상의 해를 내고 없으면 없다는 것을 알리며, 군의 덧셈은 2(s − 1) 번을 넘지 않는다.
requires: [prime-number, division-theorem, well-ordering-principle, finite-set, group, number-groups, power-in-a-group, order-of-an-element, cyclic-subgroup, discrete-logarithm-problem, group-of-units-modulo-n, order-modulo-n, double-and-add]
sources:
  - ref: oi-wiki-primality-and-factoring
    loc: "离散对数, 大步小步算法 절 discrete-logarithm.md:43–64"
    checked: original
    note: "출처는 법 m 과 서로소인 a 에서 a^x 이 b 와 합동인 x 를 x = A⌈√m⌉ − B 의 꼴로 쓰고, b·a^B 의 값을 모두 적어 둔 뒤 a^{A⌈√m⌉} 과 견준다. 이 항목은 k = is + j 의 꼴로 쓰고 유한 아벨군에서 진술한다. 그래서 역원의 배수를 한 번 구한다. 출처는 이 방법에 드는 시간도 어림하며, 이 항목은 군의 덧셈의 횟수만 센다."
  - ref: stein-elementary-number-theory
    loc: "3.2.1절 The Discrete Log Problem, pp.52–53, Problem 3.2.2 (p.53); 3.5절, Exercise 3.5, p.68"
    checked: original
    note: "출처는 이산로그 문제를 적고 하나씩 견주는 방법을 'inefficient algorithm' 이라 부른다. 예시 '법 $101$에서 밑이 $2$인 $3$의 이산로그'가 견주는 상대가 그 방법이다. 출처는 p = 23, b = 5, a = 18 에서 거듭제곱을 차례로 적어 n = 12 를 찾고, Exercise 3.5 는 p = 97, g = 5 에서 하나씩 견주어 지수를 찾게 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$A$가 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 [[group|아벨군]]이고 유한군이며 $B, P \in A$라 하자. 정수배 $k \cdot B$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이다. $k \cdot B = P$인 정수 $k$를 해라 하는 것은 [[discrete-logarithm-problem|유한 아벨군의 이산로그 문제]]의 약속이다. $t = \operatorname{ord}(B)$는 [[order-of-an-element|원소의 위수]]이고, $s$는 $s^2 \ge t$인 자연수라 하자. **아기걸음–거인걸음**(baby-step giant-step)은 다음 절차이다.

1. (입력) $B$, $P$, $s$를 받는다.
2. (아기걸음) $R_0 = 0$, $R_1 = B$로 두고 $2 \le j \le s$에서 차례로 $R_j = R_{j-1} + B$를 구한다. $R_0, \dots, R_{s-1}$을 적어 두고 $C = R_s$로 둔다.
3. (시작) $i = 0$, $S_0 = P$로 둔다.
4. (견주기) $S_i = R_j$이고 $0 \le j \le s - 1$인 $j$가 있으면, 그런 $j$ 가운데 가장 작은 것을 잡아 $is + j$를 출력하고 멈춘다.
5. (거인걸음) 그런 $j$가 없을 때, $i = s - 1$이면 "해 없음"을 출력하고 멈춘다. $i < s - 1$이면 $S_{i+1} = S_i + (-C)$를 구하고 $i$를 $i + 1$로 바꾸어 4단계로 간다.

이 절차는 다음 성질을 가진다.

- (가) (값) $0 \le j \le s$이면 $R_j = j \cdot B$이고, 나타나는 모든 $i$에서 $S_i = P - (is) \cdot B$이다.
- (나) (답) 해가 있으면 $0$ 이상인 해 가운데 가장 작은 것을 출력하고, 해가 없으면 "해 없음"을 출력한다.
- (다) (덧셈의 횟수) 군의 덧셈을 하는 횟수는 $2(s - 1)$번을 넘지 않고, 덧셈의 역원은 $-C$ 하나만 구한다. 적어 두는 원소는 $s$개이다.
- (라) ($t$를 모를 때) $s^2 \ge |A|$인 자연수 $s$이면 $s^2 \ge t$이다.
- (마) (곱셈 표기) $A$의 연산을 곱셈으로 쓰면 $R_j = B^j$, $C = B^s$, $S_i = P\,(C^{-1})^i$이고, (가)–(라)는 $k \cdot B$를 $B^k$로 바꾸어 성립한다.
:::

:::english
Let $A$ be a finite abelian group written additively as in the entry on groups of numbers, and let $B, P \in A$. The integer multiple $k \cdot B$ is that of (4) of the entry on powers in a group. As in the entry on the discrete logarithm problem in finite abelian groups, an integer $k$ with $k \cdot B = P$ is called a solution. Let $t = \operatorname{ord}(B)$ be the order of $B$ and let $s$ be a natural number with $s^2 \ge t$. **Baby-step giant-step** is the following procedure.

1. (Input) Take $B$, $P$, $s$.
2. (Baby steps) Put $R_0 = 0$ and $R_1 = B$, and for $2 \le j \le s$ compute $R_j = R_{j-1} + B$ in turn. Record $R_0, \dots, R_{s-1}$ and put $C = R_s$.
3. (Start) Put $i = 0$ and $S_0 = P$.
4. (Compare) If there is $j$ with $S_i = R_j$ and $0 \le j \le s - 1$, take the least such $j$, output $is + j$ and stop.
5. (Giant step) If there is no such $j$: when $i = s - 1$, output "no solution" and stop; when $i < s - 1$, compute $S_{i+1} = S_i + (-C)$, replace $i$ by $i + 1$ and go to step 4.

The procedure has the following properties.

- (a) (Values) $R_j = j \cdot B$ for $0 \le j \le s$, and $S_i = P - (is) \cdot B$ for every $i$ that occurs.
- (b) (Answer) If there is a solution, the output is the least solution that is at least $0$. If there is none, the output is "no solution".
- (c) (Number of additions) At most $2(s - 1)$ additions in the group are made, and only one additive inverse, $-C$, is computed. The number of recorded elements is $s$.
- (d) (When $t$ is unknown) If $s$ is a natural number with $s^2 \ge |A|$, then $s^2 \ge t$.
- (e) (Multiplicative notation) If the operation of $A$ is written as multiplication, then $R_j = B^j$, $C = B^s$ and $S_i = P\,(C^{-1})^i$, and (a)–(d) hold with $k \cdot B$ replaced by $B^k$.
:::

## 직관

$0$부터 $s^2 - 1$까지의 수는 모두 $is + j$ 꼴로 쓰입니다. $i$와 $j$는 각각 $0$부터 $s - 1$까지입니다. $k \cdot B = P$를
$$
P - (is) \cdot B = j \cdot B
$$
로 옮겨 적으면 왼쪽은 $i$만, 오른쪽은 $j$만 품습니다. 오른쪽의 값 $s$개를 먼저 적어 두고(작은 걸음), 왼쪽을 $s \cdot B$만큼씩 옮기며(큰 걸음) 적어 둔 것과 견주면 됩니다. 이산로그 문제의 (3)처럼 $0 \cdot B, 1 \cdot B, 2 \cdot B, \dots$를 하나씩 견주면 덧셈을 $t - 2$번까지 할 수 있고, 여기서는 많아야 $2(s - 1)$번입니다. 예를 들어 $t = 100$이면 $s = 10$으로 잡아 $98$번이 $18$번이 됩니다. 그 대신 원소 $s$개를 적어 두어야 합니다. $t$가 아주 작거나 $s$를 필요보다 크게 잡으면 줄어들지 않습니다.

(다)는 군의 덧셈만 셉니다. $S_i$가 적어 둔 $s$개 가운데 있는지 찾는 일은 세지 않았습니다. 하나씩 견주면 $S_i$마다 많아야 $s$번이고, 모두 합하면 많아야 $s^2$번입니다.

$s^2 \ge t$라는 가정은 가장 작은 해가 $t - 1$ 이하라는 것과 맞물려, 해가 있으면 반드시 $is + j$ 꼴의 범위 안에 있게 합니다. 군이 아벨군이라는 것은 덧셈 표기를 쓰려는 약속입니다. 실제로 쓰이는 원소는 $P$와 $B$의 배수이고, 해가 있으면 $P$도 $B$의 배수입니다.

## 왜 올바른가

**(가) 값.** $R_0 = 0 \cdot B$, $R_1 = 1 \cdot B$이고 $R_j = R_{j-1} + B$이므로 $R_j = j \cdot B$입니다. $S_0 = P$이고 $S_{i+1} = S_i - C = S_i - s \cdot B$이므로 $S_i = P - (is) \cdot B$입니다.

**(나) 답.** 출력이 $is + j$이면 (가)에 의해 $P - (is) \cdot B = j \cdot B$이므로 $(is + j) \cdot B = P$, 곧 $is + j$는 해입니다. 따라서 해가 없으면 4단계에서 멈추는 일이 없고, $i = s - 1$에 이르러 "해 없음"을 출력합니다.

해가 있다고 합시다. 이산로그 문제의 (2)에 의해 $0 \le k \le t - 1$인 해 $k_0$이 정확히 하나 있고, 이것이 $0$ 이상인 해 가운데 가장 작습니다. [[division-theorem|나눗셈 정리]]로 $k_0 = i_0 s + j_0$, $0 \le j_0 \le s - 1$로 씁니다. $k_0 \le t - 1 < s^2$이므로 $0 \le i_0 \le s - 1$입니다. 절차가 $i < i_0$에서 어떤 $j \le s - 1$로 멈춘다면 $is + j$는 해이고
$$
is + j \le (i + 1)s - 1 < i_0 s \le k_0
$$
이므로 $k_0$이 가장 작다는 것에 어긋납니다. 따라서 절차는 $i = i_0$에 이릅니다. $S_{i_0} = P - (i_0 s) \cdot B = j_0 \cdot B = R_{j_0}$이므로 여기서 멈춥니다. 그때 잡는 가장 작은 $j$는 $j_0$ 이하이고, $i_0 s + j$는 해이므로 $k_0$ 이상입니다. 그러므로 $j = j_0$이고 출력은 $k_0$입니다.

**(다) 덧셈의 횟수.** 2단계의 덧셈은 $j = 2, \dots, s$에서 한 번씩 $s - 1$번입니다. 거인걸음은 $i = 0, \dots, s - 2$에서 많아야 한 번씩이므로 $s - 1$번 이하입니다. $s = 1$이면 $C = R_1 = B$이고 덧셈은 없습니다.

**(라) $t$를 모를 때.** 이산로그 문제에서 적었듯 $t \mid |A|$이므로 $t \le |A|$입니다.

**(마) 곱셈 표기.** 덧셈 표기와 곱셈 표기는 같은 군을 적는 두 방법이므로 바꾸어 읽으면 됩니다.

## 예시와 반례

:::example[법 $101$에서 밑이 $2$인 $3$의 이산로그]
$101 < 11^2$이고 $101$은 $2$부터 $10$까지의 수로 나누어떨어지지 않으므로 소수입니다. 군 $U(101)$의 원소는 $100$개이므로 (라)에 의해 $s = 10$으로 둘 수 있습니다. 곱셈 표기로 $2$의 거듭제곱을 적습니다.

| $j$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $2^j$ | $1$ | $2$ | $4$ | $8$ | $16$ |

| $j$ | $5$ | $6$ | $7$ | $8$ | $9$ |
|---|---|---|---|---|---|
| $2^j$ | $32$ | $64$ | $27$ | $54$ | $7$ |

$2^{10} \equiv 14$이고 $14 \cdot 65 = 910 = 9 \cdot 101 + 1$이므로 $C$의 역원은 $65$입니다. $3$에서 시작해 $65$를 거듭 곱한 나머지는
$$
3,\ 94,\ 50,\ 18,\ 59,\ 98,\ 7
$$
입니다. 처음 여섯 개는 표에 없고, $i = 6$에서 $7 = 2^9$를 만납니다. 따라서 $k = 6 \cdot 10 + 9 = 69$입니다. 여기까지 군의 곱셈은 $2^2, \dots, 2^{10}$에 $9$번, 거인걸음에 $6$번으로 모두 $15$번입니다. $2^0, 2^1, \dots$를 하나씩 만들어 견주면 $2^{69}$까지 $68$번 곱합니다.
:::

:::example[해가 없는 법 $29$의 밑 $7$]
$7^2 \equiv 20$, $7^3 \equiv 24$, $7^4 \equiv 23$, $7^5 \equiv 16$, $7^6 \equiv 25$, $7^7 \equiv 1$이므로 $U(29)$에서 $7$의 위수는 $7$입니다. $3^2 \ge 7$이므로 $s = 3$입니다. 적어 두는 것은 $1$, $7$, $20$이고 $C = 24$의 역원은 $23$입니다. $2$에서 시작하면 $2$, $17$, $14$이고 어느 것도 표에 없으므로 "해 없음"입니다. 실제로 $2$는 위의 일곱 값 가운데 없습니다.
:::

:::counterexample[$s$를 너무 작게 잡은 $s = 3$]
$U(101)$에서 밑 $2$, $P = 3$에 $s = 3$을 쓰면 $s^2 = 9$입니다. 절차가 살피는 $k$는 $0$부터 $8$까지뿐이고 그때의 값 $1$, $2$, $4$, $8$, $16$, $32$, $64$, $27$, $54$에 $3$이 없으므로 "해 없음"을 출력합니다. 그러나 $69$가 해입니다. $s^2 \ge t$가 아니면 "해 없음"을 믿을 수 없습니다.
:::

## 확인 질문

:::check[$B = 0$이면 절차는 어떻게 됩니까?]
$t = 1$이므로 $s = 1$로 충분합니다. $R_0 = 0$ 하나만 적어 둡니다. $P = 0$이면 $0$을 출력하고, $P \ne 0$이면 바로 "해 없음"을 출력합니다.
:::

:::check[$s$가 $t$보다 크면 $R_j$가 서로 같을 수 있습니다. 답이 달라집니까?]
달라지지 않습니다. $R_j = R_{j+t}$이므로 같은 값이 여러 번 나올 수 있지만, 4단계에서 가장 작은 $j$를 잡으므로 (나)에 의해 가장 작은 해가 나옵니다. 가장 작은 해는 $t - 1$ 이하이므로 이때 $i = 0$에서 끝납니다.
:::
