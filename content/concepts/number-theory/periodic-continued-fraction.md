---
title: 주기 연분수
title_en: Periodic Continued Fraction
aliases: [순순환 연분수, 순환 연분수, 연분수의 주기, 가장 작은 주기, periodic continued fraction, purely periodic continued fraction, eventually periodic continued fraction, period of a continued fraction]
kind: definition
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 무한 단순 연분수가 어떤 번호 n₀ 부터 ℓ 칸마다 같은 항을 되풀이하면 주기 연분수라 하고, n₀ = 0 으로 잡을 수 있으면 순순환이라 한다. 되풀이하는 마디에 윗줄을 그어 쓰고, 모든 주기는 가장 작은 주기의 배수이며, 가장 작은 주기는 다른 주기가 통하는 번호부터 통한다. 주기적이라는 것은 정확히 두 완전몫이 같다는 것이다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, division-theorem, rational-and-irrational-numbers, finite-continued-fraction, continued-fraction-convergents, infinite-continued-fraction, continued-fraction-tail, continued-fraction-algorithm, expansion-converges-to-number, rational-iff-terminating-expansion, uniqueness-of-continued-fraction-expansion]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.5절 Quadratic Irrationals, 5.5.1 소절 Periodic Continued Fractions, Definition 5.5.3 (p.111), Example 5.5.4 (p.112); Theorem 5.5.5 의 (⇐) 증명 (p.113)
    checked: original
    note: "Definition 5.5.3(p.111)은 연분수 [a0, a1, …] 가 어떤 고정된 양의 정수 h 와 충분히 큰 모든 n 에서 aₙ = aₙ₊ₕ 일 때 주기적이라 하고, 그런 h 가운데 가장 작은 것을 the period 라 부른다. 이 항목은 그런 h 를 모두 '주기'라 부르고 가장 작은 것을 '가장 작은 주기'라 하며, '충분히 큰 n' 을 'n₀ 이상인 모든 n' 으로 적는다. Example 5.5.4(p.112)는 윗줄 기호로 [1, 2, 1, 2, …] 를 적으며(1, 2 위에 윗줄), 확인 질문 '$[\\overline{1; 2, 1, 2}]$의 가장 작은 주기는? 이 연분수는 $[\\overline{1; 2}]$와 같은가?' 가 다루는 항의 열 1, 2, 1, 2, … 와 같은 열이다. 출처는 '순순환'을 정의하지 않는다. Theorem 5.5.5 의 (⇐) 증명(p.113)은 rₙ = rₙ₊ₕ 이면 연분수가 n 부터 되풀이된다는 것을 유한 연분수의 등식 사슬로 보이며, 이 항목의 (4)의 한 방향이다. 출처는 사슬의 마지막 줄을 aₙ, …, aₙ₊ₕ₋₁ 위에 윗줄을 그은 기호로 적고, 그 사슬을 이 항목은 유일성으로 바꾼다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 循环连分数 절, continued-fraction.md:1334–1339"
    checked: original
    note: "출처는 자연수 K 와 양의 정수 L 이 있어 k ≥ K 인 모든 k 에서 a_k = a_{k+L} 일 때 循环连分数(periodic continued fraction)라 하고, 가장 작은 L 을 最小正周期, 되풀이되는 마디를 循环节이라 하며, K 를 0 으로 잡을 수 있으면 纯循环连分数(purely periodic), 그렇지 않으면 混循环连分数라 부르고 윗줄 기호를 쓴다. 이 항목의 정의와 기호는 출처와 같고, 이 항목은 '혼순환'이라는 이름을 두지 않는다. 이 절(1334–1339행)은 정의와 기호를 둔다. 완전몫(余项)이 되풀이되면 연분수가 주기적이라는 (4)의 한 방향은 같은 문서의 Lagrange 정리 증명이 '思路是证明余项会重复出现'(1386행)과 '必然在无限项内重复'(1470행)으로 쓴다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 나눗셈의 몫과 나머지는 [[division-theorem|나눗셈 정리]]의 것, 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. 유한 연분수와 그 값은 [[finite-continued-fraction|유한 연분수]]의 것이고, 무한 단순 연분수와 그 항, 값은 [[infinite-continued-fraction|무한 단순 연분수]]의 것, 꼬리와 완전몫 $r_n$은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 것이다. 실수의 연분수 전개와 전개 과정의 값 $\xi_n$은 [[continued-fraction-algorithm|실수의 연분수 전개]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이고 $\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수 전체의 집합이다.

**정의.** $a$를 무한 단순 연분수 $a_0, a_1, a_2, \dots$라 하자.

- $n_0 \in \mathbb{Z}_{\ge 0}$와 $\ell \in \mathbb{N}$에 대하여, $k \ge n_0$인 모든 정수 $k$에서 $a_{k+\ell} = a_k$일 때 "$a$는 **$n_0$부터 주기 $\ell$을 갖는다**"고 한다.
- 어떤 $n_0 \in \mathbb{Z}_{\ge 0}$부터 주기 $\ell$을 가질 때 자연수 $\ell$을 $a$의 **주기**(period)라 한다. 주기를 하나라도 갖는 $a$를 **주기 연분수**(periodic continued fraction)라 하고, 이때 $a$가 **주기적**이라고도 한다.
- $0$부터 주기 $\ell$을 갖는 자연수 $\ell$이 있으면 $a$를 **순순환 연분수**(purely periodic continued fraction)라 한다.
- $a$가 주기 연분수이면 $a$의 주기 전체의 집합은 $\mathbb{N}$의 공집합이 아닌 부분집합이므로 [[well-ordering-principle|정렬 원리]]의 (2)에 의해 최소 원소를 갖는다. 이것을 $a$의 **가장 작은 주기**(least period)라 한다.
- $x$가 무리수이면 [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (4)에 의해 $x$의 연분수 전개는 값이 $x$인 무한 단순 연분수이다. 그것이 주기 연분수일 때 "$x$의 연분수 전개는 주기적이다", 순순환 연분수일 때 "$x$의 연분수 전개는 순순환이다"라고 하며, 그 주기를 $x$의 연분수 전개의 주기라 한다.

**기호.** $n_0 \in \mathbb{Z}_{\ge 0}$, $\ell \in \mathbb{N}$이라 하고, 자연수 $c_0, c_1, \dots, c_{\ell - 1}$과, $n_0 \ge 1$이면 정수 $b_0$과 자연수 $b_1, \dots, b_{n_0 - 1}$이 주어졌다고 하자. $k < n_0$이면 $a_k = b_k$로, $k \ge n_0$이면 $k - n_0$을 $\ell$로 나눈 나머지를 $t$라 할 때 $a_k = c_t$로 정한 함수 $a : \mathbb{Z}_{\ge 0} \to \mathbb{R}$를
$$
[b_0; b_1, \dots, b_{n_0 - 1}, \overline{c_0, c_1, \dots, c_{\ell - 1}}]
$$
로 쓰고, 같은 기호로 그 값도 나타낸다. $n_0 = 0$이면 $[\overline{c_0; c_1, \dots, c_{\ell - 1}}]$로 쓴다. 윗줄을 그은 마디가 되풀이되는 부분이다.

다음이 성립한다. 아래에서 $a$는 무한 단순 연분수 $a_0, a_1, a_2, \dots$이고 $r_n$은 그 $n$번째 완전몫이다.

1. (기호) 위 기호의 열은 무한 단순 연분수이고 $n_0$부터 주기 $\ell$을 갖는다. 거꾸로 $a$가 $n_0$부터 주기 $\ell$을 가지면 $a_{n_0}, \dots, a_{n_0 + \ell - 1}$은 자연수이고, $a$는 $b_k = a_k$($k < n_0$), $c_j = a_{n_0 + j}$($0 \le j \le \ell - 1$)로 둔 위 기호의 열과 같다. 특히 $a$가 순순환이면 $a_0$은 자연수이고 $[a_0; a_1, a_2, \dots] > 1$이다.
2. (주기를 옮기기) $a$가 $n_0$부터 주기 $\ell$을 갖는다고 하자.
   - (i) $k \ge n_0$인 모든 정수 $k$와 $0$ 이상인 모든 정수 $s$에서 $a_{k + s\ell} = a_k$이다.
   - (ii) $n_1 \ge n_0$인 모든 정수 $n_1$에 대하여 $a$는 $n_1$부터 주기 $\ell$을 갖고, 모든 자연수 $s$에 대하여 $a$는 $n_0$부터 주기 $s\ell$을 갖는다.
   - (iii) 무한 단순 연분수 $b_0, b_1, b_2, \dots$와 $N \in \mathbb{Z}_{\ge 0}$이 $k \ge N$인 모든 $k$에서 $b_k = a_k$를 만족하면, $b$는 $\max\{n_0, N\}$부터 주기 $\ell$을 갖는다. 따라서 이때 $a$가 주기 연분수인 것은 정확히 $b$가 주기 연분수일 때이고, 두 연분수의 주기 전체의 집합은 같다.
3. (가장 작은 주기) $a$가 주기 연분수이고 $\ell_1$이 그 가장 작은 주기라 하자. $a$가 $n_0$부터 주기 $\ell$을 가지면 다음이 성립한다.
   - (i) $a$는 $n_0$부터 주기 $\ell_1$을 갖는다.
   - (ii) $\ell$은 $\ell_1$의 배수이다. 곧 $\ell = s\ell_1$인 자연수 $s$가 있다.
   - 특히 $a$가 순순환이면 $a$는 $0$부터 주기 $\ell_1$을 갖고, $a$의 주기는 모두 $0$부터 통한다.
4. (완전몫으로 본 판정) $n_0 \in \mathbb{Z}_{\ge 0}$, $\ell \in \mathbb{N}$이라 하자. $a$가 $n_0$부터 주기 $\ell$을 갖는 것은 정확히 $r_{n_0 + \ell} = r_{n_0}$일 때이다. 무리수 $x$의 연분수 전개가 $n_0$부터 주기 $\ell$을 갖는 것은 정확히 $x$의 전개 과정의 값이 $\xi_{n_0 + \ell} = \xi_{n_0}$을 만족할 때이다.
5. (꼬리) $a$가 $n_0$부터 주기 $\ell$을 갖는다고 하자. $n \ge n_0$인 모든 $n$에서 $a$의 $n$번째 꼬리는 순순환 연분수이고 $0$부터 주기 $\ell$을 갖는다. 특히 $n_0 = 0$이면 $x = [a_0; a_1, a_2, \dots]$에 대하여 $r_\ell = x$이고
   $$
   x = [a_0; a_1, \dots, a_{\ell - 1}, x]
   $$
   이다(오른쪽은 항이 $\ell + 1$개인 유한 연분수의 값).
:::

:::english
Arithmetic and order of real numbers, quotient and remainder of division, rational and irrational numbers, finite continued fractions and their values, infinite simple continued fractions with their terms and values, tails and the complete quotients $r_n$, and the continued fraction expansion of a real number with the values $\xi_n$ of the expansion process are as in the corresponding entries. $\mathbb{N}$ is the set of positive integers and $\mathbb{Z}_{\ge 0}$ the set of integers $\ge 0$.

**Definition.** Let $a$ be an infinite simple continued fraction $a_0, a_1, a_2, \dots$.

- For $n_0 \in \mathbb{Z}_{\ge 0}$ and $\ell \in \mathbb{N}$ we say that $a$ **has period $\ell$ from $n_0$ on** when $a_{k+\ell} = a_k$ for every integer $k \ge n_0$.
- A natural number $\ell$ is a **period** of $a$ if $a$ has period $\ell$ from some $n_0 \in \mathbb{Z}_{\ge 0}$ on. If $a$ has at least one period, $a$ is called a **periodic continued fraction**, and we also say that $a$ is **periodic**.
- If there is a natural number $\ell$ such that $a$ has period $\ell$ from $0$ on, $a$ is called a **purely periodic continued fraction**.
- If $a$ is periodic, the set of periods of $a$ is a nonempty subset of $\mathbb{N}$ and so has a least element by the well-ordering principle (2). It is called the **least period** of $a$.
- If $x$ is irrational, then by (4) of the entry on rational numbers and terminating expansions the continued fraction expansion of $x$ is an infinite simple continued fraction with value $x$. When it is periodic we say that "the continued fraction expansion of $x$ is periodic", when it is purely periodic that "the continued fraction expansion of $x$ is purely periodic", and its periods are called the periods of the continued fraction expansion of $x$.

**Notation.** Let $n_0 \in \mathbb{Z}_{\ge 0}$ and $\ell \in \mathbb{N}$, and let natural numbers $c_0, c_1, \dots, c_{\ell - 1}$ be given, together with, when $n_0 \ge 1$, an integer $b_0$ and natural numbers $b_1, \dots, b_{n_0 - 1}$. The function $a : \mathbb{Z}_{\ge 0} \to \mathbb{R}$ with $a_k = b_k$ for $k < n_0$ and $a_k = c_t$ for $k \ge n_0$, where $t$ is the remainder of $k - n_0$ upon division by $\ell$, is written
$$
[b_0; b_1, \dots, b_{n_0 - 1}, \overline{c_0, c_1, \dots, c_{\ell - 1}}],
$$
and the same symbol also denotes its value. When $n_0 = 0$ we write $[\overline{c_0; c_1, \dots, c_{\ell - 1}}]$. The block under the bar is the repeating part.

The following hold. Below, $a$ is an infinite simple continued fraction $a_0, a_1, a_2, \dots$ and $r_n$ is its $n$th complete quotient.

1. (Notation) The sequence in the notation above is an infinite simple continued fraction and has period $\ell$ from $n_0$ on. Conversely, if $a$ has period $\ell$ from $n_0$ on, then $a_{n_0}, \dots, a_{n_0 + \ell - 1}$ are natural numbers and $a$ equals the sequence of the notation with $b_k = a_k$ ($k < n_0$) and $c_j = a_{n_0 + j}$ ($0 \le j \le \ell - 1$). In particular, if $a$ is purely periodic, then $a_0$ is a natural number and $[a_0; a_1, a_2, \dots] > 1$.
2. (Moving periods) Suppose $a$ has period $\ell$ from $n_0$ on.
   - (i) For every integer $k \ge n_0$ and every integer $s \ge 0$ we have $a_{k + s\ell} = a_k$.
   - (ii) For every integer $n_1 \ge n_0$, $a$ has period $\ell$ from $n_1$ on, and for every natural number $s$, $a$ has period $s\ell$ from $n_0$ on.
   - (iii) If an infinite simple continued fraction $b_0, b_1, b_2, \dots$ and $N \in \mathbb{Z}_{\ge 0}$ satisfy $b_k = a_k$ for all $k \ge N$, then $b$ has period $\ell$ from $\max\{n_0, N\}$ on. Hence in this situation $a$ is periodic if and only if $b$ is periodic, and the two continued fractions have the same set of periods.
3. (Least period) Let $a$ be periodic with least period $\ell_1$. If $a$ has period $\ell$ from $n_0$ on, then:
   - (i) $a$ has period $\ell_1$ from $n_0$ on.
   - (ii) $\ell$ is a multiple of $\ell_1$, that is, $\ell = s\ell_1$ for some natural number $s$.
   - In particular, if $a$ is purely periodic, then $a$ has period $\ell_1$ from $0$ on, and every period of $a$ works from $0$ on.
4. (Criterion by complete quotients) Let $n_0 \in \mathbb{Z}_{\ge 0}$ and $\ell \in \mathbb{N}$. Then $a$ has period $\ell$ from $n_0$ on if and only if $r_{n_0 + \ell} = r_{n_0}$. The continued fraction expansion of an irrational number $x$ has period $\ell$ from $n_0$ on if and only if the values of the expansion process of $x$ satisfy $\xi_{n_0 + \ell} = \xi_{n_0}$.
5. (Tails) Suppose $a$ has period $\ell$ from $n_0$ on. For every $n \ge n_0$ the $n$th tail of $a$ is purely periodic and has period $\ell$ from $0$ on. In particular, if $n_0 = 0$ and $x = [a_0; a_1, a_2, \dots]$, then $r_\ell = x$ and
   $$
   x = [a_0; a_1, \dots, a_{\ell - 1}, x]
   $$
   (the right side is the value of a finite continued fraction with $\ell + 1$ terms).
:::

## 직관

소수 $0.1\overline{36} = 0.13636\dots$처럼, 연분수도 어느 자리부터 같은 마디를 끝없이 되풀이할 수 있습니다. 시계를 떠올리면 됩니다. 시곗바늘은 처음 몇 시간 동안 어디서 출발했든, 일단 돌기 시작하면 $\ell$시간마다 같은 자리에 옵니다. 출발 전의 시간이 $n_0$이고, 한 바퀴의 길이가 주기 $\ell$입니다. 정의의 "$k \ge n_0$인 모든 $k$"가 "돌기 시작한 뒤에는 언제나"에 해당하고, 처음부터 돌고 있는 시계가 순순환입니다.

한 바퀴가 $\ell$이면 두 바퀴 $2\ell$도 주기이므로 주기는 하나로 정해지지 않습니다. 그 가운데 가장 작은 것이 한 바퀴의 참된 길이이고, 다른 주기는 모두 그 배수입니다(3). 또 되풀이는 늦게 알아챌 수는 있어도 일찍 끝나지는 않아서, 어떤 주기가 $n_0$부터 통하면 가장 작은 주기도 $n_0$부터 통합니다.

(4)는 되풀이를 알아보는 방법입니다. 연분수의 항은 완전몫의 바닥으로 정해지므로, 두 번째로 같은 완전몫이 나오면 그 뒤의 항은 모두 앞에서 이미 나온 순서대로 되풀이됩니다. 완전몫이 같다는 것 하나로 무한히 많은 항이 같다는 것을 한꺼번에 얻는 셈이고, 그 근거는 무한 단순 연분수 표현의 유일성입니다.

## 증명

:::idea
(1)과 (2)는 정의를 나눗셈 정리와 귀납으로 풀어 쓰는 것이다. (3)은 두 주기가 함께 통하는 먼 자리로 옮겨 비교하고, 나눗셈의 나머지가 더 작은 주기가 되는 것을 막는다. (4)는 두 꼬리가 같은 열인지와 두 꼬리의 값이 같은지가 [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]에 의해 같은 말이라는 것이다.
:::

:::hint
(3)(i)에서 $\ell_1$이 $n_1$부터 통한다고 하자. $k \ge n_0$에서 $a_k$와 $a_{k + \ell_1}$을 둘 다 $\ell$을 $n_1$번 더한 자리로 옮기면 그 자리는 $n_1$ 이상이다.
:::

:::hint
(3)(ii)는 $\ell = s\ell_1 + t$($0 \le t < \ell_1$)로 나누고, $t \ge 1$이면 $t$가 $n_0$부터 통하는 주기가 된다는 것을 보인다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 아래에서 첨자의 크기 비교는 모두 정수의 순서이다. 연분수의 꼬리와 완전몫의 번호는 "꼬리 (4)"처럼, 무한 단순 연분수 표현의 유일성의 번호는 "유일성 (2)"처럼 짚는다. 정수 $s \ge 0$에 대한 귀납은 [[well-ordering-principle|정렬 원리]]의 (2)로 한다(성립하지 않는 가장 작은 $s$를 잡아 모순을 낸다).

**(1)** 기호의 열을 $a$라 하자. $k \ge n_0$이면 [[division-theorem|나눗셈 정리]]에 의해 $k - n_0 = s\ell + t$, $0 \le t < \ell$인 정수 $s$, $t$가 하나씩 있으므로 $a_k = c_t$는 하나로 정해지는 자연수이다. $k < n_0$이면 $a_k = b_k$이다. 따라서 $a_0$은 정수이고($n_0 \ge 1$이면 $b_0$, $n_0 = 0$이면 자연수 $c_0$), $k \ge 1$인 $a_k$는 자연수이므로 $a$는 무한 단순 연분수이다. $k \ge n_0$이면 $k + \ell - n_0 = (s + 1)\ell + t$이고 $0 \le t < \ell$이므로, 나눗셈 정리의 유일성에 의해 $k + \ell - n_0$을 $\ell$로 나눈 나머지도 $t$이고 $a_{k+\ell} = c_t = a_k$이다.

거꾸로 $a$가 $n_0$부터 주기 $\ell$을 갖는다고 하자. $0 \le j \le \ell - 1$이면 $n_0 + j + \ell \ge \ell \ge 1$이므로 $a_{n_0 + j} = a_{n_0 + j + \ell}$은 자연수이다. $b_k$, $c_j$를 진술대로 두고 기호의 열을 $\tilde a$라 하자. $k < n_0$이면 $\tilde a_k = b_k = a_k$이다. $k \ge n_0$이고 $k - n_0 = s\ell + t$($0 \le t < \ell$)이면 $\tilde a_k = c_t = a_{n_0 + t}$이다. $s \le -1$이면 $s\ell + t \le -\ell + t < 0$이 되어 $k - n_0 \ge 0$과 어긋나므로 $s \ge 0$이고((Z1)), (2)(i)(아래에서 이 부분과 따로 보인다)에 의해 $a_k = a_{(n_0 + t) + s\ell} = a_{n_0 + t}$이다. 따라서 $\tilde a = a$이다. $a$가 순순환이면 $n_0 = 0$으로 두어 $a_0 = c_0$이 자연수이고, [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (6)에 의해 $a_0 \ge 1$이므로 값은 $1$보다 크다.

**(2)** (i) $k \ge n_0$을 정하고 $s$에 대한 귀납으로 보인다. $s = 0$이면 $a_{k + 0} = a_k$이다. $a_{k + s\ell} = a_k$이면, $k + s\ell \ge k \ge n_0$이므로 주기의 정의에 의해 $a_{k + (s+1)\ell} = a_{(k + s\ell) + \ell} = a_{k + s\ell} = a_k$이다.

(ii) $k \ge n_1$이면 $k \ge n_0$이므로 $a_{k + \ell} = a_k$이다. 자연수 $s$와 $k \ge n_0$에 대하여 (i)에 의해 $a_{k + s\ell} = a_k$이므로 $a$는 $n_0$부터 주기 $s\ell$을 갖는다.

(iii) $M = \max\{n_0, N\}$으로 두자. $k \ge M$이면 $k \ge N$, $k + \ell \ge N$, $k \ge n_0$이므로 $b_{k + \ell} = a_{k + \ell} = a_k = b_k$이다. 따라서 $a$의 주기는 $b$의 주기이고, $a$와 $b$의 자리를 바꾸어 같은 논법을 쓰면 $b$의 주기는 $a$의 주기이다.

**(3)** $\ell_1$은 주기이므로 어떤 $n_1 \in \mathbb{Z}_{\ge 0}$부터 통한다.

(i) $k \ge n_0$이라 하자. $k + n_1\ell \ge n_1$이고($k \ge 0$, $\ell \ge 1$), $k + \ell_1 \ge n_0$이다. (2)(i)를 $\ell$에 대해 두 번 쓰고 $\ell_1$이 $n_1$부터 통한다는 것을 쓰면
$$
\begin{aligned}
a_{k + \ell_1} &= a_{(k + \ell_1) + n_1\ell} \\
&= a_{(k + n_1\ell) + \ell_1} \\
&= a_{k + n_1\ell} = a_k
\end{aligned}
$$
이다. 따라서 $a$는 $n_0$부터 주기 $\ell_1$을 갖는다.

(ii) 나눗셈 정리에 의해 $\ell = s\ell_1 + t$, $0 \le t < \ell_1$인 정수 $s$, $t$가 있다. 먼저 $s \ge 0$이다. $s \le -1$이면 $s\ell_1 \le -\ell_1$이고 $t < \ell_1$이므로 $\ell = s\ell_1 + t < 0$이 되어 $\ell \ge 1$과 어긋나기 때문이다((Z1)). $t \ge 1$이라고 하자. $k \ge n_0$이면 $k + t \ge n_0$이므로, (i)과 (2)(i)에 의해 $a_{k + t} = a_{(k + t) + s\ell_1}$이고, 이 자리는 $k + \ell$이므로 $a_{k + t} = a_{k + \ell} = a_k$이다. 그러면 $t$는 $n_0$부터 통하는 주기이므로 $\ell_1$의 최소성에 의해 $\ell_1 \le t$가 되어 $t < \ell_1$과 어긋난다((L1)). 따라서 $t = 0$이고 $\ell = s\ell_1$이다. $s = 0$이면 $\ell = 0$이 되어 어긋나므로 $s \ge 1$이다((Z1)).

$a$가 순순환이면 어떤 주기가 $0$부터 통하므로 (i)에 의해 $\ell_1$이 $0$부터 통하고, $a$의 아무 주기 $\ell$은 (ii)에 의해 $s\ell_1$ 꼴이므로 (2)(ii)에 의해 $0$부터 통한다.

**(4)** $a$의 $n$번째 꼬리를 $a^{(n)}$으로 쓰면, 꼬리의 정의에 의해 $a^{(n)}$의 $k$번째 항은 $a_{n + k}$이고 꼬리 (1)에 의해 $a^{(n)}$은 무한 단순 연분수이며, 그 값이 $r_n$이다.

$a$가 $n_0$부터 주기 $\ell$을 가지면, $k \ge 0$에서 $n_0 + k \ge n_0$이므로 $a^{(n_0 + \ell)}$의 $k$번째 항 $a_{n_0 + k + \ell}$은 $a^{(n_0)}$의 $k$번째 항 $a_{n_0 + k}$와 같다. 두 무한 단순 연분수가 같으므로 값도 같아서 $r_{n_0 + \ell} = r_{n_0}$이다.

거꾸로 $r_{n_0 + \ell} = r_{n_0}$이면 $a^{(n_0 + \ell)}$과 $a^{(n_0)}$은 값이 같은 무한 단순 연분수이므로 유일성 (2)에 의해 같은 연분수이다. $k \ge n_0$이면 $k - n_0 \ge 0$번째 항을 비교해 $a_{k + \ell} = a_k$를 얻는다.

$x$가 무리수이면 [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (4)에 의해 $x$의 전개는 멈추지 않고, [[expansion-converges-to-number|연분수 전개의 수렴]]의 (2)에 의해 모든 $n \ge 0$에서 $\xi_n$은 $x$의 연분수 전개의 $n$번째 완전몫과 같다. 앞의 결과를 $x$의 연분수 전개에 쓰면 된다.

**(5)** $n \ge n_0$이면 (2)(ii)에 의해 $a$는 $n$부터 주기 $\ell$을 갖는다. $k \ge 0$에서 $a^{(n)}$의 $(k + \ell)$번째 항은 $a_{n + k + \ell} = a_{n + k}$로 $k$번째 항과 같으므로, $a^{(n)}$은 $0$부터 주기 $\ell$을 갖는 순순환 연분수이다.

$a$가 $0$부터 주기 $\ell$을 가지면 (4)에서 $n_0 = 0$으로 두어 $r_\ell = r_0 = x$이다. 꼬리 (4)의 첫 식을 $n = \ell - 1 \ge 0$에 쓰면 $x = [a_0; a_1, \dots, a_{\ell - 1}, r_\ell] = [a_0; a_1, \dots, a_{\ell - 1}, x]$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$[2; \overline{1, 3}]$의 항과 주기]
$n_0 = 1$, $\ell = 2$, $b_0 = 2$, $c_0 = 1$, $c_1 = 3$인 기호입니다. $k \ge 1$이면 $k - 1$이 짝수일 때 $a_k = 1$, 홀수일 때 $a_k = 3$이므로 항은
$$
2,\ 1,\ 3,\ 1,\ 3,\ 1,\ 3,\ \dots
$$
입니다. $\ell = 2$는 $1$부터 통하는 주기이고, $4$, $6$, $\dots$도 주기입니다((2)(ii)). $\ell = 1$은 주기가 아닙니다. $a_{k+1} = a_k$이면 이웃한 두 항이 같아야 하는데 $k \ge 1$인 어느 자리에서나 $1$과 $3$이 번갈아 나오기 때문입니다. 따라서 가장 작은 주기는 $2$이고, (3)(ii)대로 모든 주기는 짝수입니다.

이 연분수는 순순환이 아닙니다. $0$부터 통하는 주기 $\ell$이 있다면 $a_\ell = a_0 = 2$여야 하는데 $k \ge 1$인 항은 $1$이나 $3$뿐입니다. 그 대신 첫째 꼬리 $1, 3, 1, 3, \dots = [\overline{1; 3}]$은 순순환입니다((5)).
:::

:::counterexample[제곱수 자리에만 $2$가 오는 열]
$k$가 제곱수($0$, $1$, $4$, $9$, $16$, $\dots$)이면 $a_k = 2$, 그렇지 않으면 $a_k = 1$인 무한 단순 연분수를 생각합니다. 항 $2$가 끝없이 다시 나오지만 이 연분수는 주기적이 아닙니다. $n_0$부터 주기 $\ell$을 갖는다고 하고, $m \ge \ell$이고 $m^2 \ge n_0$인 자연수 $m$을 잡읍시다. $a_{m^2} = 2$이므로 $a_{m^2 + \ell} = 2$여야 합니다. 그런데 $m^2 < m^2 + \ell < m^2 + 2m + 1 = (m+1)^2$이어서 $m^2 + \ell$은 이웃한 두 제곱수 사이에 있어 제곱수가 아니고, $a_{m^2 + \ell} = 1$입니다. 같은 값이 무한히 다시 나오는 것만으로는 주기적이 되지 않고, 그 간격이 일정해야 합니다.
:::

## 확인 질문

:::check[$[\overline{1; 2, 1, 2}]$의 가장 작은 주기는? 이 연분수는 $[\overline{1; 2}]$와 같은가?]
기호의 정의로 $c_0, c_1, c_2, c_3 = 1, 2, 1, 2$이면 $a_k$는 $k$를 $4$로 나눈 나머지가 $0$, $2$일 때 $1$, $1$, $3$일 때 $2$이므로 항은 $1, 2, 1, 2, 1, 2, \dots$입니다. $[\overline{1; 2}]$의 항도 $k$가 짝수일 때 $1$, 홀수일 때 $2$로 똑같으므로 두 기호는 같은 연분수입니다. $1$은 주기가 아니고($a_1 \ne a_0$, 그리고 어느 자리에서나 이웃한 두 항이 다르다) $2$는 $0$부터 통하는 주기이므로 가장 작은 주기는 $2$이고, 기호에 쓴 $4$는 그 배수입니다.
:::

:::check[무리수 $x$의 전개에서 $\xi_7 = \xi_3$이면 무엇을 알 수 있는가?]
(4)를 $n_0 = 3$, $\ell = 4$에 쓰면 $x$의 연분수 전개는 $3$부터 주기 $4$를 갖습니다. 곧 $a_3, a_4, a_5, a_6$이 끝없이 되풀이되어 $x = [a_0; a_1, a_2, \overline{a_3, a_4, a_5, a_6}]$이고, 가장 작은 주기는 (3)(ii)에 의해 $4$의 약수인 $1$, $2$, $4$ 가운데 하나입니다.
:::
