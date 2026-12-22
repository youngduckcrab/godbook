---
title: 디피–헬먼 키 교환
title_en: Diffie–Hellman Key Exchange
aliases: [디피-헬먼 키 교환, 디피 헬먼, 공통값, Diffie-Hellman key exchange, Diffie-Hellman, DH]
kind: method
field: information-theory
msc: ["94A60"]
level: undergrad
summary: 유한 아벨군 A 와 원소 B 를 함께 정해 둔 두 사람이 각자 정수 n, m 을 골라 n·B 와 m·B 만 주고받고도 같은 원소 (nm)·B 를 얻는 절차이다. 두 사람의 값이 같다는 것과, 이산로그 문제의 해를 하나라도 알면 주고받은 값만으로 같은 원소를 구할 수 있다는 것을 보인다.
requires: [group, number-groups, power-in-a-group, laws-of-exponents, order-of-an-element, double-and-add, discrete-logarithm-problem, group-of-units-modulo-n, integers-modulo-n, congruence-modulo-n, congruence-arithmetic, greatest-common-divisor]
sources:
  - ref: stein-elementary-number-theory
    loc: "3.2절 The Diffie-Hellman Key Exchange, pp.51–52; 3.2.1절 The Discrete Log Problem, pp.52–53; 3.1절 Playing with Fire, pp.49–51; 3.2.3절 The Man in the Middle Attack, p.56; 3.5절 Exercise 3.4, pp.67–68, Exercise 3.5, p.68"
    checked: original
    note: "출처는 소수 p 와 1 < g < p 인 수 g 를 정하고 g^n, g^m 을 법 p 로 주고받아 (g^n)^m ≡ (g^m)^n ≡ g^(nm) 을 함께 얻는 절차로 적는다. 이 항목은 같은 절차를 아무 유한 아벨군에서 덧셈 표기로 적는다. (가)는 출처의 6단계의 식이고, (나)는 출처 p.52 가 말로 적은 것(g 와 g^n 에서 n 을 구하면 공통의 키를 구한다)을 진술로 만든 것이다. p.53 도 이산로그 문제를 효율적으로 풀면 주고받는 메시지를 읽을 수 있다고 적는다. 예시 '법 $59$의 단원군'은 출처의 p = 97 인 예, Exercise 3.4 와 같은 종류의 계산이다. 반례 '덧셈군 $(\\mathbb{Z}_{100}, +)$에서 주고받기'는 3.1절에서 출처가 틀린 절차로 소개하는 것(g^n 대신 ng 를 주고받는 것)과 같은 발상이고, 확인 질문 '법 $17$의 단원군에서 $B = [3]$이고 주고받은 값이 $[10]$과 $[13]$이라면, 공통값은 무엇입니까?'는 Exercise 3.5 와 같은 발상이다. 출처는 3.2.3절에서 제삼자가 메시지를 가로채 바꾸는 경우를 다룬다."
  - ref: stein-elementary-number-theory
    loc: "6.4.1절 Elliptic Curve Analogs of Diffie-Hellman, pp.135–136"
    checked: original
    note: "출처는 군을 소수 법의 타원곡선 위의 점들의 군으로 바꾸어 mP, nP 를 주고받는 같은 절차를 적고, 이산로그 문제를 풀지 않고는 nmP 를 구할 수 없을 것으로 짐작한다고 한다('Presumably, an adversary can not compute nmP without solving the discrete logarithm problem')."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$A$가 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 유한 [[group|아벨군]]이고 $B \in A$라 하자. 정수배는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이다. **디피–헬먼 키 교환**(Diffie–Hellman key exchange)은 두 사람이 $A$의 원소 하나를 함께 얻는 다음 절차이다.

1. (공개된 것) 두 사람은 $A$와 $B$를 함께 정해 둔다. 이것은 누구에게나 알려도 된다.
2. (고르기) 첫째 사람은 정수 $n$을, 둘째 사람은 정수 $m$을 골라 상대에게도 알리지 않는다.
3. (주고받기) 첫째 사람은 $X = n \cdot B$를 구해 둘째 사람에게 보내고, 둘째 사람은 $Y = m \cdot B$를 구해 첫째 사람에게 보낸다.
4. (공통값) 첫째 사람은 $n \cdot Y$를, 둘째 사람은 $m \cdot X$를 구한다.

이 절차는 다음 성질을 가진다.

- (가) (두 값은 같다) $n \cdot Y = m \cdot X = (nm) \cdot B$이다. 이 원소를 두 사람의 **공통값**이라 한다.
- (나) (이산로그 문제의 해로 구하기) $n'$이 $n' \cdot B = X$인 정수이면 $n' \cdot Y$는 공통값이다. 마찬가지로 $m'$이 $m' \cdot B = Y$인 정수이면 $m' \cdot X$는 공통값이다. 곧 [[discrete-logarithm-problem|이산로그 문제]] 두 개 가운데 어느 하나의 해를 알면 $A$, $B$, $X$, $Y$만으로 공통값을 구할 수 있다.
- (다) (위수까지만 상관있다) 공통값은 $n$과 $m$을 각각 $\operatorname{ord}(B)$를 법으로 합동인 정수로 바꾸어도 변하지 않는다. $\operatorname{ord}(B)$는 [[order-of-an-element|원소의 위수]]의 것이다.

연산을 곱셈으로 쓰는 유한 아벨군 $A$와 $b \in A$에서는 $X = b^n$, $Y = b^m$을 주고받고 공통값은 $Y^n = X^m = b^{nm}$이다.
:::

:::english
Let $A$ be a finite abelian group written additively and $B \in A$. Multiples are those in (4) of powers in a group. The **Diffie–Hellman key exchange** is the following procedure by which two people obtain a common element of $A$.

1. (What is public) The two people agree on $A$ and $B$. These may be known to anyone.
2. (Choosing) The first person chooses an integer $n$ and the second person an integer $m$, each without telling even the other.
3. (Exchanging) The first person computes $X = n \cdot B$ and sends it to the second; the second person computes $Y = m \cdot B$ and sends it to the first.
4. (The common value) The first person computes $n \cdot Y$, and the second person computes $m \cdot X$.

The procedure has the following properties.

- (a) (The two values agree) $n \cdot Y = m \cdot X = (nm) \cdot B$. This element is called the **common value** of the two people.
- (b) (Using a solution of a discrete logarithm problem) If $n'$ is an integer with $n' \cdot B = X$, then $n' \cdot Y$ is the common value. Likewise, if $m'$ is an integer with $m' \cdot B = Y$, then $m' \cdot X$ is the common value. That is, anyone who knows a solution of either of the two discrete logarithm problems can compute the common value from $A$, $B$, $X$, $Y$ alone.
- (c) (Only the residue modulo the order matters) The common value does not change if $n$ and $m$ are each replaced by integers congruent to them modulo $\operatorname{ord}(B)$.

In a finite abelian group $A$ written multiplicatively, with $b \in A$, one exchanges $X = b^n$ and $Y = b^m$, and the common value is $Y^n = X^m = b^{nm}$.
:::

## 직관

두 사람이 남이 듣는 자리에서 말을 주고받아 둘만의 값을 정하려 합니다. 각자 자기만 아는 정수를 하나씩 고르고, 그 정수를 그대로 말하는 대신 $B$에 곱한 결과만 말합니다. 첫째 사람은 상대가 보낸 $m \cdot B$에 자기 정수 $n$을 곱하고, 둘째 사람은 $n \cdot B$에 자기 정수 $m$을 곱합니다. $B$를 $m$배 한 뒤 $n$배 하나 $n$배 한 뒤 $m$배 하나 결과는 $nm$배로 같으므로 두 사람은 같은 원소에 닿습니다. 각자에게 필요한 계산은 정수배뿐이고, 그것은 [[double-and-add|두 배와 더하기]]로 구합니다.

듣고 있던 사람은 $B$, $n \cdot B$, $m \cdot B$를 압니다. (나)는 그 사람이 $n$이나 $m$ 가운데 하나를 되찾는다면 공통값도 안다는 것을 말합니다. 그 밖에 공통값을 구하는 다른 길이 있는지, 정수를 되찾는 일이 얼마나 걸리는지는 군에 따라 다른 문제이고, 이 항목은 그에 관해 아무것도 진술하지 않습니다.

## 왜 올바른가

**(가)** [[laws-of-exponents|지수법칙]]의 (6)에 의해
$$
\begin{aligned}
n \cdot Y &= n \cdot (m \cdot B) = (nm) \cdot B, \\
m \cdot X &= m \cdot (n \cdot B) = (mn) \cdot B
\end{aligned}
$$
이고 $nm = mn$입니다.

**(나)** $n' \cdot B = X$이면 같은 법칙으로
$$
\begin{aligned}
n' \cdot Y &= n' \cdot (m \cdot B) = (n'm) \cdot B \\
&= m \cdot (n' \cdot B) = m \cdot X
\end{aligned}
$$
이고, (가)에 의해 이것은 공통값입니다. $n'$이 $n$과 같은 정수일 필요는 없습니다. $m'$에 대해서는 두 사람의 역할을 바꾸면 됩니다.

**(다)** $n' \equiv n \pmod{\operatorname{ord}(B)}$이고 $m' \equiv m \pmod{\operatorname{ord}(B)}$이면 [[congruence-arithmetic|합동의 계산]]의 (2)에 의해 $n'm' \equiv nm \pmod{\operatorname{ord}(B)}$이므로, 원소의 위수의 (3)에 의해 $(n'm') \cdot B = (nm) \cdot B$입니다. $A$가 유한군이므로 원소의 위수의 (6)에 의해 $\operatorname{ord}(B)$가 있습니다.

곱셈 표기의 진술은 같은 식을 $b^n$의 꼴로 쓴 것이고, 지수법칙의 (2)가 (6)의 자리에 들어갑니다.

## 예시와 반례

:::example[법 $59$의 단원군]
$59$는 홀수이므로 $\gcd(2, 59) = 1$이고 [[group-of-units-modulo-n|법 n의 단원군]]의 (1)에 의해 $[2] \in U(59)$입니다. $A = U(59)$, $b = [2]$로 정합니다. 첫째 사람은 $n = 13$을, 둘째 사람은 $m = 22$를 고릅니다.

- $2^{13} = 8192 = 59 \cdot 138 + 50$이므로 $X = [50]$입니다.
- $2^{11} = 2048 = 59 \cdot 34 + 42$이고 $42^2 = 1764 = 59 \cdot 29 + 53$이므로 $2^{22} \equiv 53$이고 $Y = [53]$입니다.

첫째 사람은 $Y^{13}$을 구합니다. $53 \equiv -6$이고 $13 = 2 \cdot (2 \cdot 3) + 1$이므로 법 $59$로 $(-6)^3 = -216 \equiv 20$, $(-6)^6 \equiv 20^2 = 400 \equiv 46$, $(-6)^{12} \equiv 46^2 = 2116 \equiv 51$, $(-6)^{13} \equiv 51 \cdot (-6) = -306 \equiv 48$입니다.

둘째 사람은 $X^{22}$을 구합니다. $50 \equiv -9$이고 $22 = 2 \cdot (2 \cdot 5 + 1)$이므로 $(-9)^2 = 81 \equiv 22$, $(-9)^4 \equiv 22^2 = 484 \equiv 12$, $(-9)^5 \equiv 12 \cdot (-9) = -108 \equiv 10$, $(-9)^{10} \equiv 100 \equiv 41$, $(-9)^{11} \equiv 41 \cdot (-9) = -369 \equiv 44$, $(-9)^{22} \equiv 44^2 = 1936 \equiv 48$입니다.

두 사람 모두 공통값 $[48]$을 얻었습니다.
:::

:::counterexample[덧셈군 $(\mathbb{Z}_{100}, +)$에서 주고받기]
(가)는 아무 유한 아벨군에서나 성립하지만, 그것만으로 듣는 사람이 공통값을 모른다고 할 수는 없습니다. $A = (\mathbb{Z}_{100}, +)$, $B = [37]$이고 주고받은 값이 $X = [5]$, $Y = [29]$라 합시다. 듣던 사람은 $37 \cdot 73 \equiv 1 \pmod{100}$에서 [[discrete-logarithm-problem|이산로그 문제]]의 (4)로 $n' = 65$가 $n' \cdot B = X$를 만족한다는 것을 압니다. 그러면 (나)에 의해 공통값은 $65 \cdot [29] = [1885] = [85]$입니다.
:::

:::counterexample[받은 값을 그냥 더하는 실수]
4단계에서 $n \cdot Y$ 대신 $X + Y$를 구하면 두 사람이 같은 원소를 얻기는 하지만, 그것은 $(n + m) \cdot B$여서 공통값 $(nm) \cdot B$와 같으리라는 법이 없습니다. 위의 $U(59)$에서 곱 $XY = [50 \cdot 53] = [2650] = [54]$는 공통값 $[48]$과 다릅니다. 게다가 $X + Y$는 주고받은 값의 합이어서 듣던 사람도 그대로 구합니다.
:::

## 확인 질문

:::check[법 $17$의 단원군에서 $B = [3]$이고 주고받은 값이 $[10]$과 $[13]$이라면, 공통값은 무엇입니까?]
$[3]$의 거듭제곱을 차례로 구하면 $[3]^1 = [3]$, $[3]^2 = [9]$, $[3]^3 = [27] = [10]$, $[3]^4 = [30] = [13]$입니다. (나)를 $n' = 3$에 쓰면 공통값은 $[13]^3$입니다. $13 \equiv -4$이고 $(-4)^3 = -64 \equiv 4 \pmod{17}$이므로 공통값은 $[4]$입니다. $m' = 4$를 써도 $10^2 = 100 \equiv 15 \equiv -2$, $10^4 \equiv 4$로 같습니다.
:::

:::check[첫째 사람이 $n$으로 $\operatorname{ord}(B)$의 배수를 고르면 어떻게 됩니까?]
$X = n \cdot B = 0$이고 공통값도 $n \cdot Y = m \cdot X = m \cdot 0 = 0$입니다. 상대가 어떤 $m$을 골랐든 공통값이 항등원으로 정해집니다. (가)는 이 경우에도 성립하지만, 이런 $n$은 두 사람만의 값을 정하는 데 쓸모가 없습니다.
:::
