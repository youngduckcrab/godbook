---
title: 두 배와 더하기로 스칼라배 구하기
title_en: Double-and-Add
aliases: [두 배와 더하기, 반복 제곱, 이진 자리, 이진 자릿수, double-and-add, square-and-multiply, repeated squaring, binary exponentiation]
kind: method
field: group-theory
msc: ["20-08", "11Y16"]
level: undergrad
summary: 군의 원소 P 와 자연수 k 에서 k 를 2로 거듭 나누어 이진 자리를 구하고, P 에서 시작해 두 배 하기와 P 더하기만으로 k·P 를 구하는 절차이다. 중간값이 모두 k 보다 크지 않은 자연수 j 의 j·P 라는 것과, k 의 이진 자릿수가 r + 1 이면 덧셈이 2r 번을 넘지 않는다는 것을 보인다.
requires: [group, number-groups, power-in-a-group, laws-of-exponents, division-theorem, strong-induction, mathematical-induction, well-ordering-principle, prime-number, prime-power-divisors, group-of-units-modulo-n, order-modulo-n]
sources:
  - ref: stein-elementary-number-theory
    loc: "2.3.2절 How to Compute a^m (mod n), pp.34–36; Algorithm 2.3.11 (Write a Number in Binary), pp.34–35; SAGE Example 2.3.12, p.35; Algorithm 2.3.13 (Compute Power), p.35; Example 2.3.14, pp.35–36"
    checked: original
    note: "출처는 정수의 거듭제곱 a^m 을 법 n 으로 계산하는 절차로 쓴다. Algorithm 2.3.11 이 m 을 2로 거듭 나누어 이진 자리를 낮은 자리부터 구하고, Algorithm 2.3.13 이 a, a^2, a^4, … 을 거듭 제곱으로 구한 뒤 자리가 1인 것만 곱한다. 이 항목은 아무 군의 원소에 대하여 쓰고, 높은 자리부터 읽어 지금까지의 값을 두 배 하고 필요하면 P 를 더하는 순서로 한다. 그러면 거듭제곱의 목록을 따로 두지 않는다. 출처는 두 알고리즘에 증명을 붙이지 않고, 횟수에 관하여 'the number of operations needed grows with the number of binary digits of m' 이라고 적는다. (마)를 법 n 의 거듭제곱에 쓰면 출처의 두 알고리즘이 구하는 a^m 이 된다. 출처의 예는 7^91 을 법 100 으로 구하는 것이고, 예시 '$3^{50}$을 $101$로 나눈 나머지'가 같은 종류의 계산이다. 확인 질문 '$100 \\cdot P$를 이 절차로 구할 때 $Q$의 값과 덧셈의 횟수는 무엇입니까?'에 쓰는 100 의 이진 자리는 SAGE Example 2.3.12 에 있다."
  - ref: stein-elementary-number-theory
    loc: "6.3.3절 Algorithm 6.3.10 의 3단계, p.133; 6.3.4절 Examples, p.134"
    checked: original
    note: "출처는 타원곡선 위의 점의 배수 mP 를 'an elliptic curve analog of Algorithm 2.3.13' 으로 구한다고 적고, 6.3.4절에서 m 을 이진법으로 적은 뒤 2^i·P 들을 구해 더한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$A$가 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 [[group|아벨군]]이고 $P \in A$이며 $k$가 자연수라 하자. 정수배 $j \cdot P$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이고, 정수의 거듭제곱 $2^r$($2^0 = 1$)은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. **두 배와 더하기**(double-and-add)는 $k \cdot P$를 구하는 다음 절차이다.

1. (입력) $P \in A$와 자연수 $k$를 받는다.
2. (이진 자리) $k_0 = k$로 두고 $i = 0, 1, 2, \dots$에서 차례로 다음을 한다. $k_i = 1$이면 $r = i$, $\varepsilon_r = 1$로 두고 이 단계를 끝낸다. $k_i \ge 2$이면 [[division-theorem|나눗셈 정리]]로 $k_i = 2k_{i+1} + \varepsilon_i$, $\varepsilon_i \in \{0, 1\}$인 정수 $k_{i+1}$, $\varepsilon_i$를 구한다.
3. (시작) $Q = P$로 둔다.
4. (되풀이) $i = r - 1, r - 2, \dots, 0$에서 차례로 다음 두 단계를 한다. $r = 0$이면 아무것도 하지 않는다.
   - **두 배 단계**: $Q$를 $Q + Q$로 바꾼다.
   - **더하기 단계**: $\varepsilon_i = 1$이면 $Q$를 $Q + P$로 바꾼다. $\varepsilon_i = 0$이면 그대로 둔다.
5. (출력) $Q$를 출력한다.

$\varepsilon_r, \varepsilon_{r-1}, \dots, \varepsilon_0$을 $k$의 **이진 자리**(binary digits), 그 개수 $r + 1$을 $k$의 **이진 자릿수**라 한다. $k = 0$이면 절차 없이 $0 \cdot P = 0$이고, $k$가 음의 정수이면 $k \cdot P = (-k) \cdot (-P)$이므로 $-P$와 자연수 $-k$로 절차를 쓴다.

이 절차는 다음 성질을 가진다.

- (가) (이진 자리) 2단계는 유한 번에 끝나고, $r$과 $k_i$, $\varepsilon_i$는 $k$만으로 정해진다. $k_r = 1$이고, $0 \le i < r$이면 $1 \le k_{i+1} < 2k_{i+1} \le k_i$이다. 또 $2^r \le k < 2^{r+1}$이다.
- (나) (중간값과 출력) $0 \le i < r$일 때, 번호 $i$의 두 배 단계를 마치면 $Q = (2k_{i+1}) \cdot P$이고, 이어서 번호 $i$의 더하기 단계를 마치면 $Q = k_i \cdot P$이다. 출력은 $k \cdot P$이다.
- (다) (덧셈의 횟수) $\varepsilon_0, \dots, \varepsilon_{r-1}$ 가운데 $1$인 것의 개수를 $s$라 하면, 3–5단계에서 $A$의 덧셈을 하는 횟수는 정확히 $r + s$번이고 $2r$번을 넘지 않는다.
- (라) (덧셈의 꼴) 번호 $i$의 두 배 단계에서 하는 덧셈은 $j = k_{i+1}$일 때의 $j \cdot P + j \cdot P$이고, 더하기 단계에서 덧셈을 하면 그것은 같은 $j$일 때의 $(2j) \cdot P + P$이다. $Q$의 값은 처음부터 끝까지 $1 \le j \le k$인 자연수 $j$에 대한 $j \cdot P$이다.
- (마) (곱셈 표기) $G$가 아벨군이 아니어도 되는 군이고 $a \in G$이면, $P$를 $a$로, $Q + Q$를 $QQ$로, $Q + P$를 $Qa$로 바꾼 같은 절차가 $a^k$를 출력한다. (나)–(라)도 $j \cdot P$를 $a^j$로 바꾸어 성립한다.
:::

:::english
Let $A$ be an abelian group written additively, $P \in A$, and $k$ a natural number. The multiple $j \cdot P$ is the one in (4) of powers in a group, and the integer power $2^r$ ($2^0 = 1$) is the usual one. **Double-and-add** is the following procedure for computing $k \cdot P$.

1. (Input) Take $P \in A$ and a natural number $k$.
2. (Binary digits) Set $k_0 = k$ and do the following for $i = 0, 1, 2, \dots$ in turn. If $k_i = 1$, set $r = i$, $\varepsilon_r = 1$ and finish this step. If $k_i \ge 2$, use the division theorem to find integers $k_{i+1}$ and $\varepsilon_i$ with $k_i = 2k_{i+1} + \varepsilon_i$ and $\varepsilon_i \in \{0, 1\}$.
3. (Start) Set $Q = P$.
4. (Repeat) For $i = r - 1, r - 2, \dots, 0$ in turn carry out the following two steps. If $r = 0$, do nothing.
   - **Doubling step**: replace $Q$ by $Q + Q$.
   - **Adding step**: if $\varepsilon_i = 1$, replace $Q$ by $Q + P$. If $\varepsilon_i = 0$, leave it unchanged.
5. (Output) Output $Q$.

The numbers $\varepsilon_r, \varepsilon_{r-1}, \dots, \varepsilon_0$ are the **binary digits** of $k$, and $r + 1$ is the **number of binary digits** of $k$. If $k = 0$, then $0 \cdot P = 0$ without any procedure; if $k$ is a negative integer, then $k \cdot P = (-k) \cdot (-P)$, so use the procedure with $-P$ and the natural number $-k$.

The procedure has the following properties.

- (a) (Binary digits) Step 2 ends after finitely many divisions, and $r$, the $k_i$ and the $\varepsilon_i$ are determined by $k$ alone. We have $k_r = 1$, and $1 \le k_{i+1} < 2k_{i+1} \le k_i$ for $0 \le i < r$. Moreover $2^r \le k < 2^{r+1}$.
- (b) (Intermediate values and output) For $0 \le i < r$, after the doubling step with index $i$ we have $Q = (2k_{i+1}) \cdot P$, and after the following adding step with index $i$ we have $Q = k_i \cdot P$. The output is $k \cdot P$.
- (c) (Number of additions) If $s$ is the number of $1$'s among $\varepsilon_0, \dots, \varepsilon_{r-1}$, then steps 3–5 perform exactly $r + s$ additions in $A$, which is at most $2r$.
- (d) (Shape of the additions) The addition in the doubling step with index $i$ is $j \cdot P + j \cdot P$ with $j = k_{i+1}$, and if the adding step performs an addition, it is $(2j) \cdot P + P$ with the same $j$. Throughout, the value of $Q$ is $j \cdot P$ for some natural number $j$ with $1 \le j \le k$.
- (e) (Multiplicative notation) If $G$ is a group, not necessarily abelian, and $a \in G$, then the same procedure with $P$ replaced by $a$, $Q + Q$ by $QQ$, and $Q + P$ by $Qa$ outputs $a^k$. Properties (b)–(d) also hold with $j \cdot P$ replaced by $a^j$.
:::

## 직관

$P$를 하나씩 더해 $50 \cdot P$를 구하려면 덧셈을 $49$번 해야 합니다. 그런데 $25 \cdot P$를 이미 안다면 그것을 자기 자신과 한 번 더하면 끝입니다. $25 \cdot P$는 $12 \cdot P$를 두 배 하고 $P$를 한 번 더하면 됩니다. 이렇게 "반으로 줄인 문제"로 거슬러 내려가면 금방 $1 \cdot P = P$에 닿습니다. 절차는 이 길을 거꾸로 올라오는 것입니다.

$k$를 $2$로 거듭 나누는 2단계는 어디에서 $P$를 더 더해야 하는지를 미리 적어 두는 일입니다. 나머지가 $1$이면 두 배만으로는 하나가 모자라므로 $P$를 더합니다. 그 나머지를 나중에 나온 것부터 늘어놓은 것이 $k$를 이진법으로 적은 것입니다. 예를 들어 $50 = 32 + 16 + 2$의 이진 자리는 $1, 1, 0, 0, 1, 0$입니다.

(가)에 의해 이진 자릿수 $r + 1$은 $2^r \le k < 2^{r+1}$인 수여서, 수가 커져도 자리는 조금씩만 늘어납니다. $k$를 $2k$로 바꾸면 자리는 끝에 $0$이 하나 붙을 뿐이고 덧셈은 한 번 늘어날 뿐입니다. (다)가 말하는 것은 덧셈의 횟수뿐입니다. 덧셈 한 번에 드는 일이 얼마인지는 군마다 다르고 이 항목에서 다루지 않습니다.

## 왜 올바른가

**(가) 이진 자리.** 자연수 $n$마다 명제 $T_n$을 "$k = n$에서 시작한 2단계는 유한 번에 끝나고, 얻은 $r$은 $2^r \le n < 2^{r+1}$을 만족한다"로 정하고 [[strong-induction|강한 귀납법]]으로 모든 자연수 $n$에서 $T_n$이 참임을 보입니다.

- $n = 1$이면 곧바로 $r = 0$으로 끝나고 $2^0 = 1 \le 1 < 2 = 2^1$입니다.
- $n \ge 2$이고 $n$보다 작은 모든 자연수에서 명제가 참이라 합시다. 나눗셈 정리로 $n = 2h + \varepsilon$, $0 \le \varepsilon < 2$인 정수 $h$, $\varepsilon$을 얻습니다. $\varepsilon$은 $0$이거나 $1$입니다. $h \le 0$이면 $n \le \varepsilon \le 1$이 되어 $n \ge 2$와 어긋나므로 $h \ge 1$입니다. 따라서 $h < 2h \le n$입니다. $h$는 $n$보다 작은 자연수이므로 $T_h$가 참이고, $h$에서 시작한 2단계는 유한 번에 끝나며 거기서 얻은 $r'$은 $2^{r'} \le h < 2^{r'+1}$을 만족합니다. $n$에서 시작한 2단계는 한 번 나눈 뒤 $h$에서 시작한 것과 같이 이어지므로 유한 번에 끝나고 $r = r' + 1$입니다. $n \ge 2h \ge 2 \cdot 2^{r'} = 2^{r}$이고, $h + 1 \le 2^{r'+1}$이므로 $n \le 2h + 1 < 2(h + 1) \le 2^{r'+2} = 2^{r+1}$입니다.

나눗셈 정리의 몫과 나머지는 하나로 정해지므로 $k_i$, $\varepsilon_i$, $r$은 $k$만으로 정해집니다. $k_r = 1$은 2단계가 끝나는 조건이고, $0 \le i < r$이면 $k_i \ge 2$이므로 위에서 $n = k_i$일 때 보인 것이 $1 \le k_{i+1} < 2k_{i+1} \le k_i$입니다.

**(나) 중간값과 출력.** $t = 0, 1, \dots, r$에 대한 [[mathematical-induction|귀납법]]으로 "4단계에서 번호 $r - 1, \dots, r - t$를 마친 때 $Q = k_{r-t} \cdot P$이다"를 보입니다. $t = 0$이면 아직 아무 번호도 하지 않았고 $Q = P = 1 \cdot P = k_r \cdot P$입니다. $t < r$이고 $t$에서 참이라 하고 $i = r - t - 1$로 두면, 번호 $i$를 시작할 때 $Q = k_{i+1} \cdot P$입니다. [[laws-of-exponents|지수법칙]]의 (6)에 의해 두 배 단계를 마치면
$$
Q = k_{i+1} \cdot P + k_{i+1} \cdot P = (2k_{i+1}) \cdot P
$$
입니다. $\varepsilon_i = 1$이면 더하기 단계를 마쳤을 때 $Q = (2k_{i+1}) \cdot P + 1 \cdot P = (2k_{i+1} + 1) \cdot P = k_i \cdot P$이고, $\varepsilon_i = 0$이면 $2k_{i+1} = k_i$이므로 그대로 $Q = k_i \cdot P$입니다. 이것은 $t + 1$일 때의 명제이고, 그 과정에서 (나)의 두 식도 얻었습니다. $t = r$이면 $Q = k_0 \cdot P = k \cdot P$이므로 출력은 $k \cdot P$입니다.

**(다) 덧셈의 횟수.** 번호 $i = 0, \dots, r - 1$마다 두 배 단계에서 덧셈을 한 번 하고, 더하기 단계에서는 $\varepsilon_i = 1$일 때만 한 번 합니다. 합하면 $r + s$번이고 $s \le r$입니다.

**(라) 덧셈의 꼴.** 덧셈의 꼴은 (나)에서 읽은 것입니다. $Q$가 갖는 값은 $k_i \cdot P$($0 \le i \le r$)이거나 $(2k_{i+1}) \cdot P$($0 \le i < r$)입니다. (가)에 의해 $1 = k_r$이고 $1 \le k_{i+1} < 2k_{i+1} \le k_i$이므로 이 배수들은 모두 $1$ 이상이고 $k_0 = k$ 이하입니다.

**(마) 곱셈 표기.** (가)는 군과 관계가 없습니다. (나)의 계산에서 쓴 것은 같은 원소의 배수끼리의 합뿐이고, 지수법칙의 (1) $a^m a^n = a^{m+n}$은 아무 군에서나 성립하므로 $a^{k_{i+1}} a^{k_{i+1}} = a^{2k_{i+1}}$, $a^{2k_{i+1}} a = a^{2k_{i+1} + 1}$로 같은 계산이 됩니다. (다)와 (라)도 그대로입니다.

**$k$가 음의 정수일 때.** 군의 거듭제곱의 (4)에서 자연수 $n = -k$에 대하여 $(-n) \cdot P = n \cdot (-P)$이므로 $k \cdot P = (-k) \cdot (-P)$입니다.

## 예시와 반례

:::example[$k = 50$]
$2$로 거듭 나누면 $50 = 2 \cdot 25 + 0$, $25 = 2 \cdot 12 + 1$, $12 = 2 \cdot 6 + 0$, $6 = 2 \cdot 3 + 0$, $3 = 2 \cdot 1 + 1$입니다. 곧 $k_0, \dots, k_5$는 $50, 25, 12, 6, 3, 1$이고 $r = 5$, $\varepsilon_0, \dots, \varepsilon_4$는 $0, 1, 0, 0, 1$입니다. 실제로 $2^5 = 32 \le 50 < 64 = 2^6$입니다. $Q$는 $P$에서 시작해 다음과 같이 바뀝니다.

| 번호 $i$ | $\varepsilon_i$ | 두 배 단계 뒤 | 더하기 단계 뒤 |
|---|---|---|---|
| $4$ | $1$ | $2 \cdot P$ | $3 \cdot P$ |
| $3$ | $0$ | $6 \cdot P$ | $6 \cdot P$ |
| $2$ | $0$ | $12 \cdot P$ | $12 \cdot P$ |
| $1$ | $1$ | $24 \cdot P$ | $25 \cdot P$ |
| $0$ | $0$ | $50 \cdot P$ | $50 \cdot P$ |

$s = 2$이므로 덧셈은 $5 + 2 = 7$번입니다.
:::

:::example[$3^{50}$을 $101$로 나눈 나머지]
$101 = 3 \cdot 33 + 2$이고 $3$의 양의 약수는 $1$과 $3$뿐이므로 $\gcd(3, 101) = 1$이고, [[group-of-units-modulo-n|법 n의 단원군]]의 (1)에 의해 $[3] \in U(101)$입니다. 군 $U(101)$에서 (마)를 $a = [3]$, $k = 50$에 씁니다. 위의 표와 같은 순서로 지수가 $1, 2, 3, 6, 12, 24, 25, 50$인 거듭제곱을 차례로 얻습니다. 법 $101$로 계산하면 다음과 같습니다.
$$
\begin{aligned}
3^2 &= 9, \\
3^3 &= 27, \\
3^6 &\equiv 27^2 = 729 \equiv 22, \\
3^{12} &\equiv 22^2 = 484 \equiv 80, \\
3^{24} &\equiv 80^2 = 6400 \equiv 37, \\
3^{25} &\equiv 37 \cdot 3 = 111 \equiv 10, \\
3^{50} &\equiv 10^2 = 100.
\end{aligned}
$$
곧 $3^{50} \equiv 100 \equiv -1 \pmod{101}$입니다. 곱셈은 $7$번이고, 다루는 수는 곱할 때마다 $101$로 나눈 나머지로 바꾸므로 $100^2$을 넘지 않습니다. 군의 거듭제곱과 정수의 거듭제곱의 관계는 [[order-modulo-n|법 n에서의 위수]]의 (10)입니다.
:::

:::counterexample[이진 자리를 낮은 자리부터 읽는 실수]
4단계는 $\varepsilon_{r-1}$부터 $\varepsilon_0$까지 내려갑니다. $k = 50$에서 자리를 $\varepsilon_0, \varepsilon_1, \dots, \varepsilon_4$, 곧 $0, 1, 0, 0, 1$의 순서로 쓰면 $Q$는 $P$, $2 \cdot P$, $5 \cdot P$, $10 \cdot P$, $20 \cdot P$, $41 \cdot P$로 바뀌어 $50 \cdot P$가 아니라 $41 \cdot P$가 나옵니다. $(\mathbb{Z}, +)$에서 $P = 1$이면 두 값은 $41$과 $50$으로 다릅니다.
:::

:::counterexample[덧셈의 횟수가 가장 적지는 않은 $k = 15$]
$k = 15$이면 $k_i$는 $15, 7, 3, 1$이고 $\varepsilon_0 = \varepsilon_1 = \varepsilon_2 = 1$이므로 이 절차의 덧셈은 $3 + 3 = 6$번입니다. 그런데 $2 \cdot P = P + P$, $3 \cdot P = 2 \cdot P + P$, $6 \cdot P = 3 \cdot P + 3 \cdot P$, $12 \cdot P = 6 \cdot P + 6 \cdot P$, $15 \cdot P = 12 \cdot P + 3 \cdot P$로 하면 다섯 번입니다. (다)는 이 절차의 횟수를 말할 뿐, 더 적게 할 수 없다고 말하지 않습니다.
:::

## 확인 질문

:::check[$100 \cdot P$를 이 절차로 구할 때 $Q$의 값과 덧셈의 횟수는 무엇입니까?]
$k_i$는 $100, 50, 25, 12, 6, 3, 1$이므로 $r = 6$이고, $\varepsilon_0, \dots, \varepsilon_5$는 $0, 0, 1, 0, 0, 1$입니다. $Q$는 $P$에서 시작해 $2$, $3$, $6$, $12$, $24$, $25$, $50$, $100$배로 바뀝니다. 덧셈은 $6 + 2 = 8$번입니다. $k = 50$일 때보다 두 배 단계가 한 번 늘었습니다.
:::

:::check[$r \ge 1$일 때 덧셈이 정확히 $2r$번인 자연수 $k$는 어떤 수입니까?]
$s = r$, 곧 $\varepsilon_0, \dots, \varepsilon_{r-1}$이 모두 $1$일 때입니다. 그러면 $k_r = 1$이고 $k_i = 2k_{i+1} + 1$이므로 $k_i + 1 = 2(k_{i+1} + 1)$입니다. $k_r + 1 = 2$에서 $r$번 두 배 하면 $k + 1 = 2^{r+1}$이므로 $k = 2^{r+1} - 1$입니다. $k = 15$가 $r = 3$인 경우입니다. 거꾸로 $r \ge 1$이면 $2^{r+1} - 1 = 2(2^r - 1) + 1$이므로, 이 수를 $2$로 나눈 나머지는 $1$이고 몫은 같은 꼴의 $2^r - 1$입니다. 되풀이하면 나머지가 모두 $1$이면서 $r$번 만에 $2^1 - 1 = 1$에 닿으므로 덧셈은 $2r$번입니다. 반대로 $s = 0$이어서 덧셈이 $r$번뿐인 것은 $k = 2^r$일 때입니다.
:::
