---
title: 페르마 판정을 통과하는 밑의 군
title_en: The Group of Bases Passing the Fermat Test
aliases: [페르마 거짓말쟁이의 부분군, 통과하는 밑의 부분군, 페르마 판정의 확률, Fermat liars, Fermat non-witness, probability of passing the Fermat test]
kind: theorem
field: number-theory
msc: ["11Y11", "20A05"]
level: undergrad
summary: n 이 페르마 판정을 통과하는 밑의 동치류 전체는 법 n 의 단원군의 부분군이다. 이 부분군이 전체가 아니면 원소의 개수가 φ(n) 의 절반 이하이므로, 1 부터 n − 1 까지에서 밑을 고르게 고를 때 통과할 확률은 1/2 이하이고 t 번 모두 통과할 확률은 1/2 의 t 제곱 이하이다.
requires: [fermat-pseudoprime, prime-number, well-ordering-principle, integers-modulo-n, group-of-units-modulo-n, order-modulo-n, euler-phi-function, coprime-to-modulus, subgroup, subgroup-criteria, laws-of-exponents, lagrange-theorem, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, uniform-distribution, product-probability-space, finite-product-of-reals, power-of-a-real-number, greatest-common-divisor]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.4.2소절 A Fermat little theorem-based primality test, Algorithm 6 p.136, Proposition 4.1 (Probabibility of successful reporting)과 그 증명 p.137; 4.7.6소절 Solovay-Strassen and Miller-Rabin failure probability bounds, Proposition 4.9 pp.162–164"
    checked: original
    note: "Proposition 4.1 은 카마이클 수가 아닌 합성수 n 에서 Algorithm 6 이 합성수라고 답할 확률이 1 − 2^{−t} 이상이라고 진술한다. 증명은 통과하는 단원의 집합 C_n 이 U_n 의 부분군이고, 전체가 아니면 라그랑주 정리로 |C_n| ≤ |U_n|/2 라는 것이다. (1), (2), (3)과 (5)의 (ii)가 이 길을 따른다. 출처는 밑을 {2, 3, …, n − 2} 에서 고르고 최대공약수도 함께 보지만, 이 항목은 밑을 {1, …, n − 1} 에서 고르고 합동식 하나만 본다. 그래서 확률을 세는 표본공간이 다르다. 출처는 t 번의 실행이 서로 독립이라고 하고, 이 항목은 그것을 곱 확률공간으로 적는다. 출처는 부분군이라는 것을 역원까지 확인해 보이고, 이 항목은 유한군의 판정법으로 줄인다. Proposition 4.9 는 다른 두 판정에서 t 번 통과했을 때 n 이 합성수일 확률을 베이즈 정리로 어림한다. 그 계산은 n 이 소수일 확률을 1/ln n 으로 두는 가정을 더한 것이다. 확인 질문 '어떤 n이 고르게 고른 밑 열 개의 판정을 모두 통과했다. (5)에서 n이 합성수일 확률이 1/1024 이하라고 말할 수 있는가?'가 묻는 구별과 관련된다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
페르마 판정을 통과한다는 것은 [[fermat-pseudoprime|페르마 유사소수]]의 것이다. 동치류 $[a]$는 [[integers-modulo-n|법 n의 정수]], $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이고, 부분군은 [[subgroup|부분군]], 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 균등 확률공간은 [[uniform-distribution|균등 분포]], 곱 확률공간과 $\operatorname{Seq}$는 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이고, 원소의 개수는 실수로도 본다.

$n$이 $2$ 이상인 자연수라 하고
$$
\begin{aligned}
F(n) = \{&[a] \in U(n) : \\
&a^{n-1} \equiv 1 \pmod n\}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (부분군) 정수 $a$에 대하여 $[a] \in F(n)$인 것은 정확히 $n$이 밑 $a$의 페르마 판정을 통과할 때이다. $F(n)$은 $U(n)$의 부분군이다.
2. (개수) $|F(n)|$은 $\varphi(n)$을 나누는 자연수이다.
3. (전체가 아닌 부분군의 크기) $H$가 $U(n)$의 부분군이고 $H \ne U(n)$이면 $2|H| \le \varphi(n)$이다.
4. (밑을 고르게 고를 때) $T \subseteq U(n)$이고 $t$가 자연수라 하자. $\Omega = \{1, \dots, n - 1\}$로 두고 $A = \{a \in \Omega : [a] \in T\}$라 하자.
   - (i) $\Omega$ 위의 균등 확률공간에서 $A$의 확률은 $\dfrac{|T|}{n - 1}$이다.
   - (ii) $\Omega$ 위의 균등 확률공간 $t$개의 곱 확률공간에서, $t$개의 좌표가 모두 $A$에 드는 사건 $\operatorname{Seq}(A, \dots, A)$의 확률은 $\left(\dfrac{|T|}{n - 1}\right)^t$이다.
   - (iii) $2|T| \le \varphi(n)$이면 (i)의 확률은 $\dfrac{1}{2}$ 이하이고 (ii)의 확률은 $\left(\dfrac{1}{2}\right)^t$ 이하이다.
5. (페르마 판정의 확률) 밑 $a$를 $\Omega = \{1, \dots, n - 1\}$ 위의 균등 확률공간에서 고른다고 하자.
   - (i) $n$이 소수이면 $F(n) = U(n)$이고, $n$이 밑 $a$의 판정을 통과할 확률은 $1$이다.
   - (ii) $F(n) \ne U(n)$이면 $n$이 밑 $a$의 판정을 통과할 확률은 $\dfrac{\varphi(n)}{2(n - 1)}$ 이하이고, 따라서 $\dfrac{1}{2}$ 이하이다. (4)의 (ii)의 곱 확률공간에서 $t$개의 밑의 판정을 모두 통과할 확률은 $\left(\dfrac{1}{2}\right)^t$ 이하이다.
:::

:::english
Passing the Fermat test is as in the entry on Fermat pseudoprimes. The class $[a]$ is that of the entry on the integers modulo $n$, $U(n)$ is that of the entry on the group of units modulo $n$, $\varphi$ is that of the entry on Euler's phi function, subgroups are those of the entry on subgroups, and the number of elements $|A|$ is that of the entry on the uniqueness of the number of elements. Uniform probability spaces are those of the entry on the uniform distribution, product probability spaces and $\operatorname{Seq}$ are those of the entry on product probability spaces and Bernoulli trials, and numbers of elements are also regarded as real numbers.

Let $n$ be a natural number with $n \ge 2$, and put
$$
\begin{aligned}
F(n) = \{&[a] \in U(n) : \\
&a^{n-1} \equiv 1 \pmod n\}.
\end{aligned}
$$
The following hold.

1. (A subgroup) For an integer $a$, $[a] \in F(n)$ exactly when $n$ passes the Fermat test to base $a$. The set $F(n)$ is a subgroup of $U(n)$.
2. (Its size) $|F(n)|$ is a natural number dividing $\varphi(n)$.
3. (Size of a subgroup that is not everything) If $H$ is a subgroup of $U(n)$ and $H \ne U(n)$, then $2|H| \le \varphi(n)$.
4. (Choosing the base uniformly) Let $T \subseteq U(n)$ and let $t$ be a natural number. Put $\Omega = \{1, \dots, n - 1\}$ and $A = \{a \in \Omega : [a] \in T\}$.
   - (i) In the uniform probability space on $\Omega$, the probability of $A$ is $\dfrac{|T|}{n - 1}$.
   - (ii) In the product probability space of $t$ copies of the uniform probability space on $\Omega$, the event $\operatorname{Seq}(A, \dots, A)$ that all $t$ coordinates lie in $A$ has probability $\left(\dfrac{|T|}{n - 1}\right)^t$.
   - (iii) If $2|T| \le \varphi(n)$, then the probability in (i) is at most $\dfrac{1}{2}$ and the probability in (ii) is at most $\left(\dfrac{1}{2}\right)^t$.
5. (Probability of passing the Fermat test) Suppose that the base $a$ is chosen in the uniform probability space on $\Omega = \{1, \dots, n - 1\}$.
   - (i) If $n$ is prime, then $F(n) = U(n)$, and the probability that $n$ passes the test to base $a$ is $1$.
   - (ii) If $F(n) \ne U(n)$, then the probability that $n$ passes the test to base $a$ is at most $\dfrac{\varphi(n)}{2(n - 1)}$, and hence at most $\dfrac{1}{2}$. In the product probability space of (4)(ii), the probability that $n$ passes the tests to all $t$ bases is at most $\left(\dfrac{1}{2}\right)^t$.
:::

## 직관

합성수 $n$을 속이는 밑, 곧 판정을 통과하는 밑이 얼마나 많을 수 있을까요? 하나하나 세는 대신 구조를 봅니다. 통과하는 두 밑을 곱하면 다시 통과합니다. $a^{n-1}$과 $b^{n-1}$이 둘 다 $1$이면 $(ab)^{n-1}$도 $1$이기 때문입니다. 그래서 통과하는 밑은 단원군 안에서 부분군을 이룹니다.

부분군의 크기는 아무 값이나 될 수 없습니다. 라그랑주 정리에 의해 전체 크기의 약수이므로, 전체가 아니면 곧바로 절반 이하로 떨어집니다. 서로소인 밑이 단 하나라도 $n$의 정체를 드러내면, 서로소인 밑의 적어도 절반이 드러내는 것입니다. (3)을 따로 적어 둔 것은 이 논법이 페르마 판정에만 쓰이는 것이 아니기 때문입니다.

확률은 밑을 고르는 일에만 붙어 있습니다. $n$은 처음부터 정해진 수이고, 소수이거나 합성수입니다. (5)의 (ii)는 "$F(n) \ne U(n)$인 $n$을 두고 밑을 $t$번 고르게 고르면 한 번도 드러나지 않을 확률이 $(1/2)^t$ 이하이다"라는 말입니다. "$t$번 통과한 $n$이 합성수일 확률"에 대해서는 아무 말도 하지 않습니다.

(5)의 (ii)에는 $F(n) \ne U(n)$이라는 가정이 있습니다. 합성수이면서 이 가정이 깨지는 수가 있다면, 그런 수에서는 서로소인 밑을 아무리 바꿔도 소용이 없습니다.

## 증명

:::idea
통과한다는 조건은 군 $U(n)$에서 $P^{n-1} = [1]$이라는 조건이다. 아벨군에서 이런 원소 전체는 곱에 닫혀 있다. 크기는 라그랑주 정리로, 확률은 $1, \dots, n - 1$ 가운데 $n$과 서로소인 수와 $U(n)$의 원소가 하나씩 짝지어진다는 것으로 얻는다.
:::

:::hint
$H \ne U(n)$이면 $[U(n) : H]$는 얼마 이상일까?
:::

:::hint
$\{1, \dots, n - 1\}$의 원소 $a$ 가운데 $[a] \in U(n)$인 것은 정확히 무엇이고, 서로 다른 $a$가 같은 동치류를 줄 수 있을까?
:::

:::proof
**(1)** $[a] = [a']$이면 $a \equiv a' \pmod n$이므로, 페르마 유사소수의 (3)의 (i)에 의해 조건 $a^{n-1} \equiv 1 \pmod n$은 동치류 $[a]$에만 달려 있다. 따라서 $F(n)$이 정해지고, $[a] \in F(n)$이면 $n$은 밑 $a$의 판정을 통과한다. 거꾸로 $n$이 밑 $a$의 판정을 통과하면 페르마 유사소수의 (1)에 의해 $\gcd(a, n) = 1$이므로 단원군의 (1)에 의해 $[a] \in U(n)$이고, $[a] \in F(n)$이다.

[[order-modulo-n|법 n에서의 위수]]의 (10)에 의해 $P \in U(n)$이 $F(n)$에 속하는 것은 정확히 군 $U(n)$에서 $P^{n-1} = [1]$일 때이다. $[1]^{n-1} = [1]$이므로 $[1] \in F(n)$이다. $P, Q \in F(n)$이면 $U(n)$이 아벨군이므로 [[laws-of-exponents|지수법칙]]의 (4)에 의해 $(PQ)^{n-1} = P^{n-1}Q^{n-1} = [1]$이고 $PQ \in F(n)$이다. $U(n)$은 유한군이므로 [[subgroup-criteria|부분군 판정법]]의 (4)에 의해 $F(n)$은 부분군이다.

**(2)** 단원군의 (5)에 의해 $|U(n)| = \varphi(n)$이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|F(n)| \ge 1$이고 $|F(n)|$은 $\varphi(n)$을 나눈다.

**(3)** $k = [U(n) : H]$라 하면 라그랑주 정리의 (1)에 의해 $\varphi(n) = k|H|$이고 $|H| \ge 1$이다. $k \le 0$이면 $\varphi(n) \le 0$이 되어 $\varphi(n) \ge 1$에 어긋나므로 $k \ge 1$이다. $k = 1$이면 $|H| = |U(n)|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $H = U(n)$이 되어 가정에 어긋난다. 따라서 $k \ge 2$이고 $2|H| \le k|H| = \varphi(n)$이다.

**(4)** $n \ge 2$이므로 $\Omega$는 원소를 $n - 1 \ge 1$개 갖는다. 피 함수의 (3)에 의해 $P_n = \{a \in \Omega : \gcd(a, n) = 1\}$이다. $a \in P_n$에 $[a] \in U(n)$을 대응시키는 함수 $f : P_n \to U(n)$을 생각한다. $f(a) = f(a')$이면 $a \equiv a' \pmod n$이고 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $a = a'$이므로 $f$는 단사이다. $U(n)$의 원소를 $[c]$, $\gcd(c, n) = 1$로 쓰고 $c$를 $n$으로 나눈 나머지를 $r$이라 하면, 같은 항목의 (4)에 의해 $r \in P_n$이고 $f(r) = [r] = [c]$이므로 $f$는 전사이다.

$a \in \Omega$이고 $[a] \in T$이면 $[a] \in U(n)$이므로 $a \in P_n$이다. 따라서 $A \subseteq P_n$이고 $A$는 $f(a) \in T$인 $a$ 전체이다. $f$가 전사이므로 $f(A) = T$이고, 단사이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|A| = |T|$이다.

(i) 균등 분포의 (2)에 의해 $A$의 확률은 $|A|/|\Omega| = |T|/(n - 1)$이다.

(ii) 곱 확률공간의 (3)에 의해 $\operatorname{Seq}(A, \dots, A)$의 확률은 모든 항이 $|T|/(n - 1)$인 길이 $t$인 열의 곱이고, [[finite-product-of-reals|실수의 유한 곱]]의 (4)에 의해 $(|T|/(n - 1))^t$이다.

(iii) $P_n \subseteq \Omega$이므로 $\varphi(n) \le n - 1$이다. $2|T| \le \varphi(n) \le n - 1$이면 $0 \le |T|/(n - 1) \le 1/2$이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii)에 의해 $(|T|/(n - 1))^t \le (1/2)^t$이다.

**(5)** (1)에 의해 $n$이 밑 $a \in \Omega$의 판정을 통과하는 것은 정확히 $[a] \in F(n)$일 때이다. 따라서 (4)를 $T = F(n)$에 쓸 수 있다.

(i) $n$이 소수라 하자. $[a] \in U(n)$이면 $\gcd(a, n) = 1$이므로 $n \nmid a$이고($n \mid a$이면 $\gcd(a, n) \ge n \ge 2$이다), 페르마 유사소수의 (4)의 (i)에 의해 $[a] \in F(n)$이다. 따라서 $F(n) = U(n)$이고 $|F(n)| = \varphi(n) = n - 1$이므로 확률은 $1$이다.

(ii) (3)에 의해 $2|F(n)| \le \varphi(n)$이다. 통과할 확률 $|F(n)|/(n - 1)$은 $\varphi(n)/(2(n - 1))$ 이하이고, 나머지는 (4)의 (iii)이다.
:::

## 예시와 반례

:::example[법 15에서 통과하는 밑의 군]
$\varphi(15) = 8$입니다. $[a] \in U(15)$의 위수는 $8$을 나누고, $[a] \in F(15)$이려면 $14$도 나누어야 하므로 $1$이나 $2$여야 합니다. 거꾸로 $a^2 \equiv 1$이면 $a^{14} \equiv 1$입니다. $15$와 서로소인 $1, 2, 4, 7, 8, 11, 13, 14$ 가운데 제곱이 $1$과 합동인 것은 $1, 4, 11, 14$이므로
$$
F(15) = \{[1], [4], [11], [14]\}
$$
입니다. 원소가 $4$개여서 (3)의 부등식이 등식이 됩니다. $1, \dots, 14$에서 고르게 고른 밑의 판정을 통과할 확률은 $4/14 = 2/7$입니다.
:::

:::counterexample[법 15의 단원 다섯 개]
(3)에서 부분군이라는 가정을 빼면 결론이 깨집니다. $T = \{[1], [2], [4], [7], [8]\}$은 $U(15)$의 부분집합이고 $U(15)$ 전체가 아니지만 $2|T| = 10 > 8 = \varphi(15)$입니다. $[2][7] = [14]$가 $T$에 들지 않으므로 $T$는 부분군이 아닙니다. 통과하는 밑이 절반을 넘지 못하는 것은 곱에 닫혀 있기 때문입니다.
:::

## 확인 질문

:::check[n = 4에서 F(4)와 통과할 확률을 구하고, (5)의 (ii)의 어림과 견주어라.]
$U(4) = \{[1], [3]\}$이고 $3^3 = 27 \equiv 3 \pmod 4$이므로 $F(4) = \{[1]\}$입니다. 밑을 $1, 2, 3$에서 고르게 고르면 통과할 확률은 $1/3$입니다. 어림은 $\varphi(4)/(2 \cdot 3) = 2/6 = 1/3$이므로 등호가 성립합니다.
:::

:::check[어떤 n이 고르게 고른 밑 열 개의 판정을 모두 통과했다. (5)에서 n이 합성수일 확률이 1/1024 이하라고 말할 수 있는가?]
말할 수 없습니다. (5)의 확률공간은 밑의 열 $\Omega \times \dots \times \Omega$에 해당하는 것이고 $n$은 거기서 고정되어 있습니다. $n$이 합성수라는 것은 이 확률공간의 사건이 아닙니다. (5)의 (ii)가 말하는 것은 $F(n) \ne U(n)$인 $n$에서는 열 번 모두 통과하는 일이 확률 $1/1024$ 이하로만 일어난다는 것입니다.
:::
