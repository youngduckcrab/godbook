---
title: 주 아이디얼 정역의 인수분해
title_en: Factorization in Principal Ideal Domains
aliases: [주 아이디얼 정역의 분해의 유일성, 아이디얼의 오름차순 열, ascending chain of ideals in a PID, uniqueness of factorization in a PID]
kind: theorem
field: ring-theory
msc: ["13F10"]
level: undergrad
summary: 주 아이디얼 정역에서 같은 원소의 두 기약원 분해는 본질적으로 같고, 0 이 아닌 비가역원마다 기약원 분해가 있으면 유일 인수분해 정역이다. 또 주어진 아이디얼의 열 I₁ ⊆ I₂ ⊆ ⋯ 은 어느 번호부터 모두 같아진다. 분해가 늘 있다는 것은 이 사이트에서 증명하지 않는다.
requires: [mathematical-induction, prime-number, well-ordering-principle, ring, integral-domain, field, ideal, polynomial-ring, divisibility-in-integral-domains, principal-ideal-domain, factorization-into-irreducibles, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, irreducible-not-prime-example]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Corollary 18.13 (p.229), Lemma 18.14 와 Theorem 18.15 (p.230); 18.4절 Exercises, 연습문제 18 (p.236)"
    checked: original
    note: "Corollary 18.13(p.229)은 주 아이디얼 정역의 기약원이 소원이라는 것이다(이 사이트의 principal-ideal-domain (6)). Lemma 18.14(p.230)는 주 아이디얼 정역의 아이디얼 I1 ⊂ I2 ⊂ ⋯ 에 대하여 n ≥ N 이면 In = IN 인 N 이 있다는 것이고, 증명은 합집합이 아이디얼임을 보이고 그 생성원이 놓인 IN 을 잡는다. 이 항목의 (3)과 그 증명은 이것과 같다. 18.4절의 연습문제 18(p.236)은 가환환이 오름차순 사슬 조건을 만족하는 것이 모든 아이디얼이 유한 생성인 것과 같음을 보이라고 하는데, (3)의 증명은 그 한 방향을 주 아이디얼로 한 것이다. Theorem 18.15(p.230)는 주 아이디얼 정역이 ufd 라는 것이다. 그 존재 부분은 a = a1 b1, a1 = a2 b2, … 처럼 분해를 거듭해 아이디얼의 열을 만들고 Lemma 18.14 를 쓰며, 유일성 부분은 Corollary 18.13 으로 인수를 하나씩 지운다. 이 항목은 유일성 부분만 (1)로 싣는다((1)은 uniqueness-when-irreducibles-are-prime (1)을 쓴다)."
  - ref: stacks-project-algebra
    loc: "Factorization 절, Lemma 034R, algebra.tex:29382–29410 와 Lemma 034V, algebra.tex:29627–29635"
    checked: original
    note: "Lemma 034R 은 주 아이디얼의 오름차순 사슬 조건을 만족하는 정역에서 0 이 아닌 비가역원이 기약원 분해를 갖는다는 것이고, 증명은 분해가 없는 원소에서 시작해 x1, x2, … 를 차례로 정해 나간다(Continuing in this fashion). Lemma 034V 는 주 아이디얼 정역이 UFD 라는 것이고, 증명은 PID 가 뇌터 환이라는 것과 Lemma 034T 의 높이 1 판정(algebra.tex:29459 의 lemma-characterize-UFD-height-1)에 기댄다."
  - ref: coykendall-gotti-atomicity
    loc: "1절 Introduction, Theorem 2 뒤의 문단 (p.3)"
    checked: original
    note: "출처는 '체르멜로–프렝켈 집합론(곧 선택 공리 없이)에서는 모든 PID 가 UFD 임을 보일 수 없다(모든 PID 가 극대 아이디얼을 갖는다는 것조차)'고 적고, 근거로 W. Hodges 의 1976년 논문의 Corollary 10 을 든다. 증명은 싣지 않는다. 이 항목의 설명 글은 이 문장만 옮긴다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 D 의 기약원·소원·최대공약원 예를 다시 따지고 Stacks 034R 의 고르는 증명을 원문으로 확인."
added: 2026-12-03
---

:::statement
$D$가 [[principal-ideal-domain|주 아이디얼 정역]]이라 하자. 아이디얼과 주 아이디얼 $aD$는 [[ideal|아이디얼]]의 것이고, 가역원은 [[field|가역원과 체]]의 것이며, 기약원 분해와 "본질적으로 같다"는 [[factorization-into-irreducibles|기약원 분해]]의 것이다. 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]]의 것이다.

1. (분해는 하나뿐이다) $D$에서 같은 원소의 두 기약원 분해는 본질적으로 같다.
2. (분해가 있으면 유일 인수분해 정역) $0$이 아니고 가역원이 아닌 $D$의 모든 원소가 기약원 분해를 가지면, $D$는 유일 인수분해 정역이다.
3. (아이디얼의 오름차순 열) 자연수 $n$마다 $D$의 아이디얼 $I_n$이 정해져 있고 모든 자연수 $n$에서 $I_n \subseteq I_{n+1}$이라 하자. 그러면 자연수 $N$이 있어 $n \ge N$인 모든 자연수 $n$에서 $I_n = I_N$이다.
:::

:::english
Let $D$ be a principal ideal domain. Ideals and principal ideals $aD$ are those of the entry on ideals, units are those of the entry on units and fields, and factorizations into irreducibles and "essentially equal" are those of the entry on factorization into irreducibles. Unique factorization domains are those of the entry on unique factorization domains.

1. (Factorizations are unique) In $D$, any two factorizations into irreducibles of the same element are essentially equal.
2. (Existence gives a UFD) If every nonzero nonunit of $D$ has a factorization into irreducibles, then $D$ is a unique factorization domain.
3. (Ascending sequences of ideals) Suppose that for each natural number $n$ an ideal $I_n$ of $D$ is given and $I_n \subseteq I_{n+1}$ for every natural number $n$. Then there is a natural number $N$ such that $I_n = I_N$ for every natural number $n \ge N$.
:::

## 직관

주 아이디얼 정역에서는 기약원이 모두 소원입니다([[principal-ideal-domain|주 아이디얼 정역]]의 (6)). 그러니 [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]가 그대로 쓰여, 분해가 있기만 하면 그것은 본질적으로 하나뿐입니다((1)). 남는 것은 분해가 늘 **있는지**입니다.

교과서는 보통 이것을 (3)으로 보입니다. 원소 $a$를 쪼개고, 쪼갠 조각을 또 쪼개는 일이 끝없이 계속된다고 하면, 조각들이 생성하는 주 아이디얼의 열 $aD \subseteq a_1 D \subseteq a_2 D \subseteq \cdots$에서 이웃한 두 아이디얼이 늘 서로 다릅니다. (3)은 이런 열이 어느 번호부터 멈춘다는 것이므로 쪼개기가 끝없이 계속될 수 없다는 결론이 나옵니다. 그런데 이 논법은 각 단계에서 쪼개는 방법을 하나씩 **골라** 열을 만들어야 합니다. 이 사이트는 이렇게 끝없이 되풀이해 고르는 일을 쓰지 않으므로(선택 공리를 쓰지 않는다) 이 부분을 싣지 않습니다. (3) 자체는 열이 미리 주어져 있으면 고르는 일 없이 증명됩니다.

고르는 일 없는 다른 증명을 기대할 수도 없습니다. Coykendall 과 Gotti 는 선택 공리가 없는 체르멜로–프렝켈 집합론(ZF)에서는 모든 주 아이디얼 정역이 유일 인수분해 정역임을 보일 수 없다고 적고, 그 근거로 Hodges 의 1976년 논문을 듭니다. 그래서 이 항목은 (2)처럼 분해의 존재를 가정으로 둡니다. 정수와 체 위의 다항식환처럼 분해가 있음을 따로 보일 수 있는 주 아이디얼 정역에는 (2)가 그대로 쓰입니다.

## 증명

:::idea
(1)과 (2)는 주 아이디얼 정역의 기약원이 소원이라는 것과 [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (1), (3)이다. (3)은 모든 $I_n$의 합집합이 아이디얼이라는 것을 보이고, 그 생성원이 들어 있는 번호를 잡는다.
:::

:::hint
(3)에서 합집합의 두 원소가 각각 $I_j$, $I_k$에 있으면, 번호가 큰 쪽의 아이디얼에 둘 다 들어 있습니다. 먼저 $j \le k$이면 $I_j \subseteq I_k$임을 귀납법으로 보이세요.
:::

:::proof
**1.** [[principal-ideal-domain|주 아이디얼 정역]]의 (6)에 의해 $D$의 모든 기약원은 소원이다. [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (1)에 의해 같은 원소의 두 기약원 분해는 본질적으로 같다.

**2.** 가정이 [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (3)의 (i)이고, (1)의 증명의 첫 문장이 그 (ii)이다. 따라서 $D$는 유일 인수분해 정역이다.

**3.** *첫째 단계: $j \le k$이면 $I_j \subseteq I_k$이다.* 자연수 $j$를 고정하고, $k \ge j$인 자연수 $k$에 대한 명제 "$I_j \subseteq I_k$"를 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = j$이면 참이다. $I_j \subseteq I_k$이면 가정에 의해 $I_k \subseteq I_{k+1}$이므로 $I_j \subseteq I_{k+1}$이다.

*둘째 단계: 합집합은 아이디얼이다.*
$x \in I_n$인 자연수 $n$이 있는 $x \in D$ 전체의 집합을 $I$로 두자. 모든 $n$에서 $I_n \subseteq I$이다. $I_1$은 아이디얼이므로 $0 \in I_1 \subseteq I$이고 $I \ne \emptyset$이다. $x, y \in I$이면 $x \in I_j$, $y \in I_k$인 자연수 $j$, $k$가 있다. $j \le k$이면 첫째 단계에 의해 $x, y \in I_k$이고, $k \le j$이면 같은 이유로 $x, y \in I_j$이다. 어느 쪽이든 그 아이디얼에서 $x - y$가 그 안에 있으므로 $x - y \in I$이다. $x \in I_j$이고 $r \in D$이면 $rx \in I_j \subseteq I$이고 $D$는 가환환이므로 $xr = rx \in I$이다. [[ideal|아이디얼]]의 (1)에 의해 $I$는 $D$의 아이디얼이다.

*셋째 단계.* $D$는 주 아이디얼 정역이므로 $I = aD$인 $a \in D$가 있다. [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $a \in aD = I$이므로 $a \in I_N$인 자연수 $N$이 있다. 같은 (6)의 (ii)에 의해 $aD \subseteq I_N$이다. $n \ge N$이면 첫째 단계와 둘째 단계에 의해
$$I_N \subseteq I_n \subseteq I = aD \subseteq I_N$$
이므로 $I_n = I_N$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}$에서 커지다가 멈추는 아이디얼의 열]
[[principal-ideal-domain|주 아이디얼 정역]]의 (1)에 의해 $\mathbb{Z}$는 주 아이디얼 정역입니다. $I_1 = 12\mathbb{Z}$, $I_2 = 6\mathbb{Z}$, $I_3 = 3\mathbb{Z}$로 두고 $n \ge 4$이면 $I_n = 3\mathbb{Z}$라 합시다. $12 = 6 \cdot 2 \in 6\mathbb{Z}$, $6 = 3 \cdot 2 \in 3\mathbb{Z}$이므로 [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $12\mathbb{Z} \subseteq 6\mathbb{Z} \subseteq 3\mathbb{Z}$이고, 모든 $n$에서 $I_n \subseteq I_{n+1}$입니다. 합집합은 $3\mathbb{Z}$이고 그 생성원 $3$은 $I_3$에 있으므로, (3)의 증명대로 $N = 3$을 잡으면 $n \ge 3$에서 $I_n = I_3$입니다. $6 \notin 12\mathbb{Z}$이므로 $I_2 \ne I_1$이고, $N = 1$로는 안 됩니다.
:::

:::example[$\mathbb{Z}$에서 (2)를 쓰기]
$\mathbb{Z}$에서 $0$이 아니고 가역원이 아닌 정수는 소인수분해의 존재로부터 기약원 분해를 가집니다([[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (4)의 증명). 그래서 (2)에 의해 $\mathbb{Z}$가 유일 인수분해 정역이라는 것을 다시 얻습니다. 예를 들어 $-20$의 두 기약원 분해 $2, 2, -5$와 $-2, 5, 2$는 (1)에 의해 본질적으로 같습니다.
:::

:::counterexample[주 아이디얼 정역이 아닌 정역에서 (1)의 결론이 깨지는 예]
[[irreducible-not-prime-example|소원이 아닌 기약원]]의 정역 $D$(체 위의 다항식 가운데 일차 계수가 $0$인 것 전체)에서 $X^6$은 본질적으로 같지 않은 두 기약원 분해 $X^2, X^2, X^2$와 $X^3, X^3$을 갖습니다. 그러므로 (1)에 의해 이 $D$는 주 아이디얼 정역이 아닙니다.
:::

## 확인 질문

:::check[(3)에서 $I_n \subseteq I_{n+1}$이라는 가정 없이 아이디얼의 열이 아무렇게나 주어지면, 어느 번호부터 모두 같아진다고 할 수 있는가?]
아닙니다. $\mathbb{Z}$에서 $n$이 홀수이면 $I_n = 2\mathbb{Z}$, 짝수이면 $I_n = 3\mathbb{Z}$로 두면, 어떤 $N$을 잡아도 $N$ 뒤에 $2\mathbb{Z}$와 $3\mathbb{Z}$가 번갈아 나옵니다. $2 \in 2\mathbb{Z}$이지만 $2 \notin 3\mathbb{Z}$이므로 두 아이디얼은 다릅니다.
:::

:::check[(3)의 증명에서 $N$은 어떤 원소로 정해지는가?]
합집합 $I$를 생성하는 원소 $a$를 하나 잡고, $a$가 들어 있는 $I_N$의 번호 $N$을 잡습니다. 그러면 $I_N$이 이미 $I$ 전체를 품어서, 그 뒤의 아이디얼은 모두 $I_N$과 같습니다.
:::
