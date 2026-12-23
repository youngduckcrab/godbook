---
title: 환에서 반복 제곱으로 거듭제곱 구하기
title_en: Powers by Repeated Squaring in a Ring
aliases: [반복 제곱, 법 n의 거듭제곱 계산, 이진 거듭제곱, repeated squaring, binary exponentiation, modular exponentiation]
kind: method
field: number-theory
msc: ["11Y16", "13A99"]
level: undergrad
summary: 단위원을 갖는 가환환의 원소 a 와 자연수 k 에서, k 의 이진 자리를 높은 자리부터 읽으며 제곱하기와 a 곱하기만으로 a 의 k 제곱을 구하는 절차이다. 이진 자릿수가 r + 1 이면 곱셈은 2r 번을 넘지 않는다. a 가 가역원이 아니어도 되고, 법 n 의 정수에서는 나머지만으로 계산한다.
requires: [ring, field, ring-examples, finite-products-in-a-commutative-ring, double-and-add, integers-modulo-n, residues-modulo-n, prime-power-divisors, mathematical-induction]
sources:
  - ref: stein-elementary-number-theory
    loc: "2.3.2절 How to Compute a^m (mod n), pp.34–36; Algorithm 2.3.11 (Write a Number in Binary), pp.34–35; Algorithm 2.3.13 (Compute Power), p.35; Example 2.3.14, pp.35–36"
    checked: original
    note: "출처 Algorithm 2.3.13 은 a^m 을 법 n 으로 구한다. a, a^2, a^4, … 을 제곱으로 구한 뒤 이진 자리가 1 인 것을 곱하며, 'always working modulo n' 이라고 적는다. 이 항목은 높은 자리부터 읽는 순서로 하고, 법 n 의 정수 대신 단위원을 갖는 가환환에서 진술하며, 법 n 의 경우가 (라)이다. 출처의 예는 7^91 을 법 100 으로 구하는 것이고, 예시 '$5^{22}$을 $23$으로 나눈 나머지'가 같은 종류의 계산이다."
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "1.11절 Modular arithmetic, Example 1.11.1, p.40"
    checked: original
    note: "출처의 예는 3^49 을 법 19 로 구한다. 3^1, 3^2, 3^4, …, 3^32 을 제곱으로 구해 49 의 이진 자리가 1 인 것을 곱하고, 따로 3 의 거듭제곱에서 −1 이 나오는 것을 써서 다시 구한다."
  - ref: schoof-four-primality-testing-algorithms
    loc: "1절, Theorem 1.1 의 증명 다음 문단, p.3; 2절, Algorithm 2.2 다음의 'Running time analysis', p.8"
    checked: original
    note: "출처는 ℤ/nℤ 의 거듭제곱을 지수의 이진 전개로 구한다고 적고(p.3), 환 ℤ[ζ_r]/(n) 에서도 n제곱에 드는 곱셈의 횟수를 어림한다(p.8). 이 항목이 법 n 의 정수만이 아니라 단위원을 갖는 가환환에서 진술하는 것이 뒤의 경우와 맞는다. 출처는 횟수를 O 기호로 적고, 이 항목은 (나)의 식으로 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$R$이 단위원 $1$을 갖는 [[ring|가환환]]이고 $a \in R$이며 $k$가 자연수라 하자. 거듭제곱 $a^j$($j \ge 0$, $a^0 = 1$)는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 정수의 거듭제곱 $2^r$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 자연수 $k$에서 정해지는 $r$, $k_0, \dots, k_r$과 이진 자리 $\varepsilon_0, \dots, \varepsilon_r$은 [[double-and-add|두 배와 더하기로 스칼라배 구하기]]의 2단계와 (가)의 것이다. 곧 $k_0 = k$, $k_r = 1$이고 $0 \le i < r$이면 $k_i = 2k_{i+1} + \varepsilon_i$, $\varepsilon_i \in \{0, 1\}$이며, $2^r \le k < 2^{r+1}$이다. **반복 제곱**(repeated squaring)은 $a^k$를 구하는 다음 절차이다.

1. (입력) $a \in R$와 자연수 $k$를 받는다.
2. (이진 자리) $r$, $k_i$, $\varepsilon_i$를 구한다.
3. (시작) $Q = a$로 둔다.
4. (되풀이) $i = r - 1, r - 2, \dots, 0$에서 차례로 다음 두 단계를 한다. $r = 0$이면 아무것도 하지 않는다.
   - **제곱 단계**: $Q$를 $QQ$로 바꾼다.
   - **곱하기 단계**: $\varepsilon_i = 1$이면 $Q$를 $Qa$로 바꾼다. $\varepsilon_i = 0$이면 그대로 둔다.
5. (출력) $Q$를 출력한다.

$k = 0$이면 절차 없이 $a^0 = 1$이다. 이 절차는 다음 성질을 가진다.

- (가) (중간값과 출력) $0 \le i < r$일 때, 번호 $i$의 제곱 단계를 마치면 $Q = a^{2k_{i+1}}$이고, 이어서 번호 $i$의 곱하기 단계를 마치면 $Q = a^{k_i}$이다. 출력은 $a^k$이고, $Q$의 값은 처음부터 끝까지 $1 \le j \le k$인 자연수 $j$에 대한 $a^j$이다.
- (나) (곱셈의 횟수) $\varepsilon_0, \dots, \varepsilon_{r-1}$ 가운데 $1$인 것의 개수를 $s$라 하면, 3–5단계에서 $R$의 곱셈을 하는 횟수는 정확히 $r + s$번이고 $2r$번을 넘지 않는다.
- (다) (군의 절차와의 관계) $a$가 [[field|가역원]]이면 이 절차는 두 배와 더하기의 (마)를 가역원의 군 $R^{\times}$와 $a$에 쓴 것과 같은 절차이다. (가)와 (나)는 $a$가 가역원이 아니어도 성립한다.
- (라) (법 $n$의 나머지) $n \ge 2$가 자연수이고 $x$가 정수라 하자. $x$를 $n$으로 나눈 나머지를 $x_0$이라 하고, 정수 $c = x_0$에서 시작해 제곱 단계에서는 $c$를 $c \cdot c$를 $n$으로 나눈 나머지로, $\varepsilon_i = 1$인 곱하기 단계에서는 $c$를 $c \cdot x_0$을 $n$으로 나눈 나머지로 바꾼다. 그러면 출력은 $x^k$를 $n$으로 나눈 나머지이다. $c$는 늘 $0$ 이상 $n - 1$ 이하이고, 나누기 전의 곱은 $0$ 이상 $(n - 1)^2$ 이하이다.
- (마) (지수가 $2^e m$일 때) $e \ge 0$이 정수이고 $m$이 자연수라 하자. $b_0 = a^m$으로 두고 $0 \le i < e$에서 차례로 $b_{i+1} = b_i b_i$로 정하면, $0 \le i \le e$인 모든 $i$에서 $b_i = a^{2^i m}$이다. 곧 $a^m$을 구한 뒤 제곱을 $e$번 하면 $a^{2^e m}$과 그 사이의 $a^{2^i m}$을 모두 얻는다.
:::

:::english
Let $R$ be a commutative ring with identity $1$, let $a \in R$, and let $k$ be a natural number. The powers $a^j$ ($j \ge 0$, $a^0 = 1$) are those of the entry on finite products and powers in a commutative ring, and the integer power $2^r$ is that of the entry on prime powers and their divisors. The numbers $r$, $k_0, \dots, k_r$ and the binary digits $\varepsilon_0, \dots, \varepsilon_r$ determined by $k$ are those of step 2 and property (a) of the entry on double-and-add. That is, $k_0 = k$, $k_r = 1$, for $0 \le i < r$ we have $k_i = 2k_{i+1} + \varepsilon_i$ with $\varepsilon_i \in \{0, 1\}$, and $2^r \le k < 2^{r+1}$. **Repeated squaring** is the following procedure for computing $a^k$.

1. (Input) Take $a \in R$ and a natural number $k$.
2. (Binary digits) Find $r$, the $k_i$ and the $\varepsilon_i$.
3. (Start) Set $Q = a$.
4. (Repeat) For $i = r - 1, r - 2, \dots, 0$ in turn carry out the following two steps. If $r = 0$, do nothing.
   - **Squaring step**: replace $Q$ by $QQ$.
   - **Multiplying step**: if $\varepsilon_i = 1$, replace $Q$ by $Qa$. If $\varepsilon_i = 0$, leave it unchanged.
5. (Output) Output $Q$.

If $k = 0$, then $a^0 = 1$ without any procedure. The procedure has the following properties.

- (a) (Intermediate values and output) For $0 \le i < r$, after the squaring step with index $i$ we have $Q = a^{2k_{i+1}}$, and after the following multiplying step with index $i$ we have $Q = a^{k_i}$. The output is $a^k$, and throughout, the value of $Q$ is $a^j$ for some natural number $j$ with $1 \le j \le k$.
- (b) (Number of multiplications) If $s$ is the number of $1$'s among $\varepsilon_0, \dots, \varepsilon_{r-1}$, then steps 3–5 perform exactly $r + s$ multiplications in $R$, which is at most $2r$.
- (c) (Relation to the procedure in a group) If $a$ is a unit, this is the same procedure as (e) of the entry on double-and-add applied to the group of units $R^{\times}$ and $a$. Properties (a) and (b) hold even if $a$ is not a unit.
- (d) (Remainders modulo $n$) Let $n \ge 2$ be a natural number and $x$ an integer. Let $x_0$ be the remainder of $x$ on division by $n$. Start with the integer $c = x_0$; in a squaring step replace $c$ by the remainder of $c \cdot c$ on division by $n$, and in a multiplying step with $\varepsilon_i = 1$ replace $c$ by the remainder of $c \cdot x_0$ on division by $n$. Then the output is the remainder of $x^k$ on division by $n$. The number $c$ always lies between $0$ and $n - 1$, and the products before division lie between $0$ and $(n - 1)^2$.
- (e) (Exponents of the form $2^e m$) Let $e \ge 0$ be an integer and $m$ a natural number. Set $b_0 = a^m$ and $b_{i+1} = b_i b_i$ for $0 \le i < e$ in turn. Then $b_i = a^{2^i m}$ for all $i$ with $0 \le i \le e$. That is, after computing $a^m$, squaring $e$ times gives $a^{2^e m}$ and all the $a^{2^i m}$ in between.
:::

## 직관

$a^{22}$은 $a^{11}$을 제곱한 것이고, $a^{11}$은 $a^5$을 제곱해 $a$를 한 번 곱한 것입니다. 이렇게 지수를 반으로 줄여 가면 곧 $a^1 = a$에 닿습니다. 절차는 이 길을 거꾸로 올라옵니다. [[double-and-add|두 배와 더하기로 스칼라배 구하기]]와 같은 절차이고, 덧셈 대신 곱셈으로 적었을 뿐입니다.

그런데도 따로 적는 까닭은 $a$가 역원을 갖지 않아도 되기 때문입니다. 군에서 쓰는 절차는 군의 원소에만 쓸 수 있으므로 환에서는 가역원에만 바로 쓸 수 있습니다. 절차가 하는 일은 제곱하기와 $a$ 곱하기뿐이고 나누는 일이 없으므로, 필요한 것은 $a^{i+j} = a^i a^j$라는 지수법칙 하나입니다. 이 법칙은 환의 모든 원소에서 성립합니다. 그래서 어떤 수가 법 $n$의 가역원인지 미리 알지 못해도 거듭제곱을 계산할 수 있습니다.

(나)가 세는 것은 환의 곱셈의 횟수입니다. 곱셈 한 번에 드는 일은 환마다 다르고 이 항목에서 다루지 않습니다. (라)는 법 $n$에서는 곱할 때마다 나머지로 바꾸어도 답이 달라지지 않고, 그러면 다루는 수가 $n$에만 기대는 크기 안에 머문다는 말입니다.

(마)는 지수를 $2^e m$으로 미리 쪼갠 경우입니다. 이때는 마지막 $e$번이 모두 제곱이고, 그 중간값 $a^m, a^{2m}, a^{4m}, \dots$을 차례로 볼 수 있습니다.

## 왜 올바른가

"거듭제곱의 ($n$)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 ($n$)입니다.

**(가) 중간값과 출력.** $t = 0, 1, \dots, r$에 대한 [[mathematical-induction|귀납법]]으로 "4단계에서 번호 $r - 1, \dots, r - t$를 마친 때 $Q = a^{k_{r-t}}$이다"를 보입니다. $t = 0$이면 $Q = a = a^1 = a^{k_r}$입니다. $t < r$이고 $t$에서 참이라 하고 $i = r - t - 1$로 두면, 번호 $i$를 시작할 때 $Q = a^{k_{i+1}}$입니다. 거듭제곱의 (6)의 (ii)에 의해 제곱 단계를 마치면
$$
Q = a^{k_{i+1}} a^{k_{i+1}} = a^{2k_{i+1}}
$$
입니다. $\varepsilon_i = 1$이면 같은 (6)의 (i)에 의해 곱하기 단계를 마쳤을 때 $Q = a^{2k_{i+1}} a = a^{2k_{i+1} + 1} = a^{k_i}$이고, $\varepsilon_i = 0$이면 $2k_{i+1} = k_i$이므로 그대로 $Q = a^{k_i}$입니다. 이것이 $t + 1$일 때의 명제이고, 그 과정에서 (가)의 두 식을 얻었습니다. $t = r$이면 $Q = a^{k_0} = a^k$입니다. 두 배와 더하기의 (가)에 의해 $k_r = 1$이고 $0 \le i < r$이면 $1 \le k_{i+1} < 2k_{i+1} \le k_i$이므로, 나타난 지수는 모두 $1$ 이상 $k$ 이하입니다.

**(나) 곱셈의 횟수.** 번호 $i = 0, \dots, r - 1$마다 제곱 단계에서 한 번, 곱하기 단계에서는 $\varepsilon_i = 1$일 때만 한 번 곱합니다. 합하면 $r + s$번이고 $s \le r$입니다.

**(다) 군의 절차와의 관계.** $a \in R^{\times}$이면 군 $R^{\times}$의 곱은 $R$의 곱을 제한한 것이므로([[field|가역원과 체]]의 (1)) 두 절차가 하는 계산이 같습니다. 거듭제곱의 (8)에 의해 두 곳의 $a^j$도 같습니다. (가)와 (나)의 논의에서는 $a$가 가역원이라는 것을 쓰지 않았습니다.

**(라) 법 $n$의 나머지.** $n \ge 2$이므로 $\mathbb{Z}_n$은 단위원을 갖는 가환환입니다([[ring-examples|환의 예]]의 (3)). 이 환과 동치류 $[x]$에 절차를 씁니다. $Q = [c]$이고 $c'$이 $c \cdot c$를 $n$으로 나눈 나머지이면 [[residues-modulo-n|법 n에 대한 나머지]]의 1에 의해 $c' \equiv c \cdot c \pmod n$이므로 [[integers-modulo-n|법 n의 정수]]의 (2)에 의해 $QQ = [c \cdot c] = [c']$입니다. $[x] = [x_0]$이므로 곱하기 단계도 같습니다. 따라서 (라)의 $c$는 늘 $Q = [c]$를 만족하고, (가)와 거듭제곱의 (10)의 (ii)에 의해 마지막에 $[c] = [x]^k = [x^k]$입니다. 곧 $c \equiv x^k \pmod n$이고 $0 \le c \le n - 1$이므로 $c$는 $x^k$를 $n$으로 나눈 나머지입니다. $c$와 $x_0$이 $0$ 이상 $n - 1$ 이하이므로 두 수의 곱은 $0$ 이상 $(n - 1)^2$ 이하입니다.

**(마) 지수가 $2^e m$일 때.** $i$에 대한 귀납법입니다. $2^0 m = m$이므로 $b_0 = a^{2^0 m}$입니다. $i < e$이고 $b_i = a^{2^i m}$이면 거듭제곱의 (6)의 (ii)에 의해 $b_{i+1} = a^{2^i m + 2^i m} = a^{2^{i+1} m}$입니다.

## 예시와 반례

:::example[$5^{22}$을 $23$으로 나눈 나머지]
$22 = 2 \cdot 11 + 0$, $11 = 2 \cdot 5 + 1$, $5 = 2 \cdot 2 + 1$, $2 = 2 \cdot 1 + 0$이므로 $k_0, \dots, k_4$는 $22, 11, 5, 2, 1$이고 $r = 4$, $\varepsilon_0, \dots, \varepsilon_3$은 $0, 1, 1, 0$입니다. (라)의 $c$는 $5$에서 시작해 다음과 같이 바뀝니다.

| 번호 $i$ | $\varepsilon_i$ | 제곱 단계 뒤 | 곱하기 단계 뒤 | 지수 $k_i$ |
|---|---|---|---|---|
| $3$ | $0$ | $25 \to 2$ | $2$ | $2$ |
| $2$ | $1$ | $4 \to 4$ | $20 \to 20$ | $5$ |
| $1$ | $1$ | $400 \to 9$ | $45 \to 22$ | $11$ |
| $0$ | $0$ | $484 \to 1$ | $1$ | $22$ |

화살표는 $23$으로 나눈 나머지로 바꾼 것입니다. 따라서 $5^{22} \equiv 1 \pmod{23}$이고, 도중에 $5^{11} \equiv 22 \equiv -1 \pmod{23}$도 얻습니다. 곱셈은 $4 + 2 = 6$번입니다.
:::

:::example[가역원이 아닌 $2$의 거듭제곱: 법 $12$]
$2 \cdot 6 = 12 \equiv 0 \pmod{12}$이므로 $[2]$는 $\mathbb{Z}_{12}$의 가역원이 아닙니다. 그래도 절차는 그대로 쓸 수 있습니다. $k = 10$이면 $k_i$는 $10, 5, 2, 1$이고 $\varepsilon_0, \varepsilon_1, \varepsilon_2$는 $0, 1, 0$입니다. $c$는 $2$에서 시작해 $4$, $16 \to 4$, $4 \cdot 2 = 8$, $64 \to 4$로 바뀌므로 $2^{10} \equiv 4 \pmod{12}$입니다. 실제로 $2^{10} = 1024 = 85 \cdot 12 + 4$입니다.
:::

:::counterexample[나머지로 바꾸지 않은 정수의 계산 $2^{100}$]
환 $\mathbb{Z}$에서 $2^{100}$을 구할 때 이진 자리는 $r = 6$, $s = 2$이므로 곱셈은 $8$번뿐입니다. 그러나 나오는 수
$$
\begin{aligned}
2^{100} = {} &1267650600228229 \\
&401496703205376
\end{aligned}
$$
는 십진법으로 $31$자리입니다(두 줄은 한 수를 나누어 적은 것입니다). (나)는 곱셈의 횟수만 말하고 다루는 수의 크기는 말하지 않습니다. 법 $n$의 계산에서는 (라)처럼 곱할 때마다 나머지로 바꾸기 때문에 수가 커지지 않습니다.
:::

## 확인 질문

:::check[$a^{560}$을 바로 구할 때와 $560 = 2^4 \cdot 35$로 쪼개어 구할 때 곱셈의 횟수는 각각 몇 번입니까?]
둘 다 $11$번입니다. $560 = 512 + 32 + 16$이므로 $r = 9$, $s = 2$이고 (나)에 의해 $11$번입니다. $35 = 32 + 2 + 1$이므로 $a^{35}$는 $r = 5$, $s = 2$에서 $7$번이고, (마)에 의해 제곱을 $4$번 더 하면 $11$번입니다. $560$을 $2$로 나눌 때 처음 네 나머지가 $0$이므로 두 계산은 실제로 같은 순서입니다.
:::

:::check[$a = 0$이면 절차는 무엇을 출력합니까?]
모든 단계에서 $Q = 0$이므로 $0$을 출력합니다. $k \ge 1$이면 $0^k = 0$이므로 맞는 답입니다. $k = 0$일 때는 절차를 쓰지 않고 $0^0 = 1$로 정했으므로 답이 다릅니다. 입력의 $k$를 자연수로 둔 것이 이 때문입니다.
:::
