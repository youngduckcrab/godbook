---
title: 르장드르 기호
title_en: Legendre Symbol
aliases: [르장드르 부호, Legendre symbol, 이차잉여 기호]
kind: definition
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 홀수인 소수 p 와 정수 a 에 대하여 르장드르 기호를 p 가 a 를 나누면 0, a 가 법 p 의 이차잉여이면 1, 이차비잉여이면 −1 인 정수로 정하고, 그것이 법 p 로 aᵐ (p = 2m + 1) 과 합동이라는 것, 곱셈을 지킨다는 것, 1 부터 p − 1 까지의 합이 0 이라는 것을 보인다.
requires: [quadratic-residue, euler-criterion, prime-number, divisibility, well-ordering-principle, integer-cancellation, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, laws-of-exponents-for-integers, euler-phi-function, multiplication-permutes-reduced-residues, function, injective-surjective-bijective, finite-set, number-groups, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring]
sources:
  - ref: stein-elementary-number-theory
    loc: 4.1절 Statement of the Quadratic Reciprocity Law, Definition 4.1.2 와 그 뒤의 예 (p.70), 그 뒤의 문단과 Lemma 4.1.4 (p.71). 4.2절 Corollary 4.2.3 (p.74)
    checked: original
    note: "출처 Definition 4.1.2(p.70)는 홀수인 소수 p 와 정수 a 에 대하여 gcd(a, p) ≠ 1 이면 0, 이차잉여이면 +1, 이차비잉여이면 −1 로 정하고, 이 기호가 'a divided by p' 와 같은 표기이니 헷갈리지 말라고 적는다. 이 항목은 gcd(a, p) ≠ 1 을 p | a 로 썼다(p 가 소수이므로 같은 조건이지만, 이 항목은 그 같음을 쓰지 않고 이차잉여의 정의의 세 경우로 정했다). 출처는 정의 뒤에 법 5 에서 a = 1, …, 5 의 기호를 적는다. (2)는 출처가 p.71 에서 '(a/p) only depends on a (mod p)' 라고 증명 없이 적은 것이고, p.72 에서도 'The symbol (a/p) only depends on the residue class of a modulo p' 라고 다시 적는다. (3)은 Corollary 4.2.3(p.74)의 끝 문장 '(a/p) ≡ a^((p−1)/2) (mod p)' 이고, 출처는 이것을 p ∤ a 인 경우의 4.2절 첫머리의 가정 아래 적는다. 이 항목은 p | a 인 경우도 넣고 −1, 0, 1 가운데 하나뿐이라는 것을 함께 적었다. (4)는 출처 Lemma 4.1.4(p.71)가 (Z/pZ)* → {±1} 이 전사인 준동형이라고 한 것의 정수판이다. 출처는 원시근의 지수의 홀짝으로 증명하고, 이 항목은 (3)으로 증명했다. (6)은 출처 4.4절의 Lemma 4.4.9(p.84) 'g_0 = 0' 과 같은 내용이다(그 합은 n = 0 부터이고 n = 0 의 항은 0 이다). 출처는 Lemma 4.1.4 의 준동형의 상 +1 과 −1 에 원소가 반씩 간다는 것('half the elements')으로 증명하고, 이 항목은 비잉여 하나를 곱해 합을 재배열하는 길로 증명했다. 예시 '법 19에서 2, 3, 6'의 두 비잉여의 곱이 잉여라는 결론은 Lemma 4.1.4 의 증명의 '홀 + 홀 = 짝' 과 같은 내용이고, 합성수를 두 소인수로 쪼개어 (4)로 계산하는 것은 출처 Example 4.1.8(p.73, (69/389) = (3/389)(23/389))과 같은 발상이다. 확인 질문 '$\\left(\\frac{30}{23}\\right)$을 구하라.'의 aᵐ 계산은 출처 SAGE Example 4.2.2(p.74)와 Example 4.2.5(p.75)와 같은 발상이다. 확인 질문 '$\\left(\\frac{45}{13}\\right)$을 구하라.'가 줄여 얻는 (5/13) = −1 과 반례 '법 7에서 3 + 5'의 (5/7) = −1 은 출처 표 4.1(p.72, p 를 바꾸며 (5/p) 를 적은 표)의 두 칸과 같은 값이다. 연습문제 4.1(p.89)은 (3/97), (3/389), (22/11), (5!/7) 을 손으로 계산하게 하고, 답(p.152)은 1, −1, 0, 1 이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(출처의 정의 주장 대조, p = 3 경계). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 홀수인 [[prime-number|소수]]이고, [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 하나 정해진다고 하자. 이차잉여와 이차비잉여는 [[quadratic-residue|이차잉여]]의 뜻이고, 정수의 거듭제곱 $a^m$은 [[congruence-arithmetic|합동의 계산]]의 진술에서 정한 것이다. 정수 $a$에 대하여 $\left(\frac{a}{p}\right)$를, $p \mid a$이면 $0$, $a$가 법 $p$의 이차잉여이면 $1$, $a$가 법 $p$의 이차비잉여이면 $-1$로 정한다. 이차잉여의 정의의 마지막 문장에 의해 모든 정수 $a$는 세 경우 가운데 정확히 하나에 해당하므로 이것은 정수 하나로 정해진다. 이 정수를 $a$와 $p$의 **르장드르 기호**(Legendre symbol)라 한다. 기호 $\left(\frac{a}{p}\right)$는 분수 $a/p$가 아니라 $-1$, $0$, $1$ 가운데 하나인 정수이다.

다음이 성립한다. 아래에서 $a$, $b$는 정수이다.

1. (값) $\left(\frac{a}{p}\right)$는 $-1$, $0$, $1$ 가운데 하나이다. $\left(\frac{a}{p}\right) = 0$인 것은 정확히 $p \mid a$일 때이고, $\left(\frac{a}{p}\right) = 1$인 것은 정확히 $a$가 법 $p$의 이차잉여일 때이며, $\left(\frac{a}{p}\right) = -1$인 것은 정확히 $a$가 법 $p$의 이차비잉여일 때이다.
2. (합동인 수) $a \equiv b \pmod p$이면 $\left(\frac{a}{p}\right) = \left(\frac{b}{p}\right)$이다.
3. (오일러 판정법) $\left(\frac{a}{p}\right) \equiv a^m \pmod p$이다. 또 $\left(\frac{a}{p}\right)$는 $-1$, $0$, $1$ 가운데 법 $p$로 $a^m$과 합동인 하나뿐인 수이다.
4. (곱셈성) $\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$이다.
5. (제곱) $\left(\frac{1}{p}\right) = 1$이다. $p \nmid a$이면 $\left(\frac{a^2}{p}\right) = 1$이고, 모든 정수 $b$에 대하여 $\left(\frac{a^2 b}{p}\right) = \left(\frac{b}{p}\right)$이다.
6. (합) 덧셈군 $(\mathbb{Z}, +)$에서의 [[finite-sums-in-a-ring|유한 합]]에 대하여
   $$\sum_{k=1}^{p-1} \left(\frac{k}{p}\right) = 0$$
   이다.
:::

:::english
Let $p$ be an odd prime, and let $m$ be the natural number with $p = 2m + 1$, determined by item (5) of the entry on quadratic residues. Quadratic residues and nonresidues are as in that entry, and the power $a^m$ of an integer is the one defined in the statement of the entry on congruence arithmetic. For an integer $a$, set $\left(\frac{a}{p}\right) = 0$ if $p \mid a$, $\left(\frac{a}{p}\right) = 1$ if $a$ is a quadratic residue modulo $p$, and $\left(\frac{a}{p}\right) = -1$ if $a$ is a quadratic nonresidue modulo $p$.

By the last sentence of the definition of quadratic residues, every integer $a$ falls under exactly one of the three cases, so this determines a single integer. This integer is called the **Legendre symbol** of $a$ and $p$. The symbol $\left(\frac{a}{p}\right)$ is not the fraction $a/p$; it is an integer equal to one of $-1$, $0$, $1$.

The following hold. Below, $a$ and $b$ are integers.

1. (Values) $\left(\frac{a}{p}\right)$ is one of $-1$, $0$, $1$. We have $\left(\frac{a}{p}\right) = 0$ exactly when $p \mid a$, $\left(\frac{a}{p}\right) = 1$ exactly when $a$ is a quadratic residue modulo $p$, and $\left(\frac{a}{p}\right) = -1$ exactly when $a$ is a quadratic nonresidue modulo $p$.
2. (Congruent numbers) If $a \equiv b \pmod p$, then $\left(\frac{a}{p}\right) = \left(\frac{b}{p}\right)$.
3. (Euler's criterion) $\left(\frac{a}{p}\right) \equiv a^m \pmod p$. Moreover, $\left(\frac{a}{p}\right)$ is the only one of $-1$, $0$, $1$ that is congruent to $a^m$ modulo $p$.
4. (Multiplicativity) $\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$.
5. (Squares) $\left(\frac{1}{p}\right) = 1$. If $p \nmid a$, then $\left(\frac{a^2}{p}\right) = 1$, and $\left(\frac{a^2 b}{p}\right) = \left(\frac{b}{p}\right)$ for every integer $b$.
6. (Sum) For the finite sum in the additive group $(\mathbb{Z}, +)$,
   $$\sum_{k=1}^{p-1} \left(\frac{k}{p}\right) = 0.$$
:::

## 직관

르장드르 기호는 "법 $p$에서 제곱인가"를 $1$, $-1$, $0$의 세 값으로 적어 두는 표시입니다. 실수의 부호에 비유하면, 양수에 $1$, 음수에 $-1$, $0$에 $0$을 붙이는 것처럼 이차잉여에 $1$, 이차비잉여에 $-1$, $p$의 배수에 $0$을 붙입니다. 이 비유가 맞아떨어지는 곳은 곱입니다. 양수끼리, 음수끼리 곱하면 양수이고 둘이 섞이면 음수이듯, 이차잉여끼리나 이차비잉여끼리의 곱은 이차잉여이고 섞이면 이차비잉여입니다((4)). 맞지 않는 곳은 합입니다. 법 $3$에서 $1$은 이차잉여인데 $1 + 1 = 2$는 이차비잉여입니다.

곱셈을 지키는 까닭은 [[euler-criterion|오일러 판정법]]이 기호를 $a^m$의 나머지로 바꿔 주기 때문입니다((3)). 거듭제곱은 곱을 지키므로 $(ab)^m = a^m b^m$이고, $-1$, $0$, $1$은 법 $p$로 서로 다르므로 나머지가 같으면 기호도 같습니다. 그래서 기호를 계산할 때는 $a$를 소수의 곱으로 쪼개어 하나씩 계산하거나, $a^m$을 직접 계산할 수 있습니다.

(6)은 $1, \dots, p - 1$ 가운데 $1$과 $-1$이 같은 수만큼 있다는 말입니다. 증명은 개수를 세지 않고, 이차비잉여 $c$를 곱하면 $1, \dots, p - 1$의 나머지가 순서만 바뀌는데 기호는 모두 부호가 바뀐다는 데서 합 $S$가 $-S$와 같다는 것을 얻습니다.

:::remark[(1)–(6)의 증명]
아래에서 "이차잉여의 ($k$)"는 [[quadratic-residue|이차잉여]]의 ($k$), "판정법의 ($k$)"는 [[euler-criterion|오일러 판정법]]의 ($k$)이다.

**(1)** 정의에서 바로 나온다. 세 경우가 겹치지 않으므로 값이 $0$, $1$, $-1$인 것이 정확히 각 경우이다.

**(2)** 이차잉여의 (1)에 의해 $a$와 $b$는 세 경우 가운데 같은 경우에 해당한다.

**(3)** $p \mid a$이면 $a \equiv 0 \pmod p$이고 [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $a^m \equiv 0^m \pmod p$이다. [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (1)에 의해 $0^1 = 0$이고, $m \ge 2$이면 $m - 1$은 자연수이며 $0^m = 0^{m-1} \cdot 0 = 0$이다. 따라서 $a^m \equiv 0 = \left(\frac{a}{p}\right)$이다. $p \nmid a$이면 판정법의 (2)에 의해, $a$가 이차잉여이면 $a^m \equiv 1 = \left(\frac{a}{p}\right)$이고 이차비잉여이면 $a^m \equiv -1 = \left(\frac{a}{p}\right)$이다. 어느 경우에도 [[congruence-is-an-equivalence-relation|합동은 동치관계]]의 대칭성에 의해 $\left(\frac{a}{p}\right) \equiv a^m$이다.

$c$가 $-1$, $0$, $1$ 가운데 하나이고 $c \equiv a^m \pmod p$이면, 대칭성과 추이성에 의해 $c \equiv \left(\frac{a}{p}\right) \pmod p$이다. 이차잉여의 (5)에 의해 $-1$, $0$, $1$ 가운데 서로 다른 두 수는 합동이 아니므로 $c = \left(\frac{a}{p}\right)$이다.

**(4)** $u = \left(\frac{a}{p}\right)$, $v = \left(\frac{b}{p}\right)$라 하자. (3)과 합동의 계산의 (2)에 의해 $uv \equiv a^m b^m \pmod p$이고, 정수의 지수법칙의 (4)에 의해 $a^m b^m = (ab)^m$이다. $u$와 $v$는 $-1$, $0$, $1$ 가운데 하나이므로 $uv$도 그렇다. $u = 0$이면 $uv = 0$, $u = 1$이면 $uv = v$, $u = -1$이면 $uv = -v$이고 $-v$는 $1$, $0$, $-1$ 가운데 하나이다. 따라서 $uv$는 $-1$, $0$, $1$ 가운데 법 $p$로 $(ab)^m$과 합동인 수이고, (3)의 유일성을 $ab$에 쓰면 $uv = \left(\frac{ab}{p}\right)$이다.

**(5)** 이차잉여의 (2)에 의해 $p \nmid a$이면 $a^2$은 이차잉여이므로 (1)에 의해 $\left(\frac{a^2}{p}\right) = 1$이다. $p \mid 1$이면 [[prime-number|소수]]의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $p \le 1$이 되어 $p \ge 3$(이차잉여의 (5))에 어긋나므로([[well-ordering-principle|정렬 원리]]의 (L1)) $p \nmid 1$이다. $1^2 = 1$이므로 $\left(\frac{1}{p}\right) = 1$이다. 마지막 문장은 (4)를 $a^2$과 $b$에 써서 $\left(\frac{a^2 b}{p}\right) = \left(\frac{a^2}{p}\right)\left(\frac{b}{p}\right) = \left(\frac{b}{p}\right)$이다.

**(6)** $n = p - 1 = 2m$이라 하고, $1 \le k \le n$인 $k$마다 $t_k = \left(\frac{k}{p}\right)$로 둔다. $S = \sum_{k=1}^{n} t_k$라 하자. 덧셈군 $(\mathbb{Z}, +)$는 [[number-groups|수로 이루어진 군]]의 (1)에 의해 덧셈 표기로 쓰는 아벨군이므로 [[finite-sums-in-a-ring|환의 유한 합]]과 [[rearranging-finite-sums-in-a-ring|유한 합의 재배열]]을 쓸 수 있다.

이차잉여의 (6)의 (iii)에 의해 $\{1, \dots, n\}$ 안에 이차비잉여 $c$가 있고, (1)에 의해 $\left(\frac{c}{p}\right) = -1$이다. [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $P_p = \{1, \dots, n\}$이므로 $\gcd(c, p) = 1$이고, $p \ge 2$이다. [[multiplication-permutes-reduced-residues|법과 서로소인 수를 곱한 나머지의 재배열]]의 (1), (2)에 의해, $ck$를 $p$로 나눈 나머지를 $\sigma(k)$라 하면 $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$은 [[injective-surjective-bijective|전단사]]이고 모든 $k$에서 $\sigma(k) \equiv ck \pmod p$이다. 유한 합의 재배열의 (2)에 의해
$$\sum_{k=1}^{n} t_{\sigma(k)} = \sum_{k=1}^{n} t_k = S$$
이다. 한편 각 $k$에서 (2)와 (4)에 의해
$$t_{\sigma(k)} = \left(\frac{ck}{p}\right) = \left(\frac{c}{p}\right)\left(\frac{k}{p}\right) = -t_k$$
이므로, 환의 유한 합의 (3)과 (6)의 (ii)에 의해 $\sum_{k=1}^{n} t_{\sigma(k)} = \sum_{k=1}^{n} (-t_k) = -S$이다. 따라서 $S = -S$이고, 양변에 $S$를 더하면 $2S = S + S = 0$이다. [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (1)에 의해 $2 = 0$이거나 $S = 0$인데 $2 \ne 0$이므로 $S = 0$이다.
:::

## 예시와 반례

:::example[법 19에서 2, 3, 6]
($19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$이고 $5^2 > 19$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $19$는 소수입니다.) $19 = 2 \cdot 9 + 1$이므로 $m = 9$입니다. $2^9 = 512 = 19 \cdot 27 - 1$이므로 $2^9 \equiv -1$이고 (3)에 의해 $\left(\frac{2}{19}\right) = -1$입니다. $3^3 = 27 \equiv 8$이고 $3^9 = (3^3)^3 \equiv 8^3 = 512 \equiv -1$이므로 $\left(\frac{3}{19}\right) = -1$입니다. (4)에 의해 $\left(\frac{6}{19}\right) = (-1)(-1) = 1$이고, 실제로 $5^2 = 25 = 19 + 6$이어서 $6$은 법 $19$의 이차잉여입니다. 두 이차비잉여의 곱이 이차잉여가 된 예입니다.
:::

:::example[법 7의 르장드르 기호의 합]
($7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $7$은 소수입니다.) 법 $7$에서 $1, 2, 4$가 이차잉여이고 $3, 5, 6$이 이차비잉여이므로($1^2 = 1$, $3^2 = 9 \equiv 2$, $2^2 = 4$이고, [[quadratic-residue|이차잉여]]의 (6)의 (ii)에 의해 이것이 전부입니다) $k = 1, \dots, 6$의 기호는 차례로 $1, 1, -1, 1, -1, -1$이고 합은 $0$입니다((6)). $-6 \equiv 1 \pmod 7$이므로 (2)에 의해 $\left(\frac{-6}{7}\right) = \left(\frac{1}{7}\right) = 1$이고, $21 = 7 \cdot 3$이므로 $\left(\frac{21}{7}\right) = 0$입니다.
:::

:::counterexample[법 7에서 3 + 5]
($7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $7$은 소수입니다.) 기호는 곱을 지키지만 합은 지키지 않습니다. $\left(\frac{3}{7}\right) + \left(\frac{5}{7}\right) = (-1) + (-1) = -2$인데 $3 + 5 = 8 \equiv 1 \pmod 7$이므로 $\left(\frac{8}{7}\right) = 1$입니다. $-2$는 기호의 값이 될 수도 없습니다.
:::

## 확인 질문

:::check[$\left(\frac{45}{13}\right)$을 구하라.]
($13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이고 $4^2 > 13$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $13$은 소수입니다.) $45 = 3^2 \cdot 5$이고 $13 \nmid 3$이므로 (5)에 의해 $\left(\frac{45}{13}\right) = \left(\frac{5}{13}\right)$입니다. $13 = 2 \cdot 6 + 1$이므로 $5^6$을 봅니다. $5^2 = 25 = 26 - 1 \equiv -1$이므로 $5^6 = (5^2)^3 \equiv (-1)^3 = -1 \pmod{13}$이고, (3)에 의해 $\left(\frac{5}{13}\right) = -1$입니다. 따라서 $\left(\frac{45}{13}\right) = -1$입니다.
:::

:::check[$\left(\frac{30}{23}\right)$을 구하라.]
($23 = 2 \cdot 11 + 1 = 3 \cdot 7 + 2 = 4 \cdot 5 + 3$이고 $5^2 > 23$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $23$은 소수입니다.) $30 - 7 = 23$이므로 (2)에 의해 $\left(\frac{30}{23}\right) = \left(\frac{7}{23}\right)$입니다. $23 = 2 \cdot 11 + 1$이므로 $7^{11}$을 봅니다. $7^2 = 49 \equiv 3$, $7^4 \equiv 9$, $7^8 \equiv 81 = 69 + 12 \equiv 12$이고 $7^{11} = 7^8 \cdot 7^2 \cdot 7 \equiv 12 \cdot 3 \cdot 7 = 252 = 23 \cdot 11 - 1 \equiv -1 \pmod{23}$입니다. 따라서 $\left(\frac{30}{23}\right) = -1$입니다.
:::
