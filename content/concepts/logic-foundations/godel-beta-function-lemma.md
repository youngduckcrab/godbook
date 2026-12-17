---
title: 괴델의 β 함수 보조정리
title_en: Gödel's Beta Function Lemma
aliases: [β 함수 보조정리, 괴델의 β 함수, 칸토어 짝짓기, beta function lemma, Gödel's beta function, Cantor pairing function]
kind: theorem
field: logic-foundations
msc: ["03F30", "03D20", "11A05"]
level: undergrad
summary: 칸토어 짝짓기 cpair(a, b) = (a+b)(a+b+1)/2 + a 가 0 이상인 정수의 순서쌍과 0 이상인 정수 사이의 전단사임을 보이고, 그 두 역 cleft, cright 와 나머지 rem 으로 괴델의 β 함수 β(d, i) = rem(1 + (i+1)·cright(d), cleft(d)) 를 정한다. 0 이상인 정수의 유한열 a_0, …, a_n 마다 모든 i ≤ n 에서 β(d, i) = a_i 인 수 d 가 있다. 증명은 1 + (i+1)·j! 꼴의 수들이 쌍마다 서로소라는 것과 환의 중국인의 나머지 정리로 한다.
requires: [division-and-primes-are-primitive-recursive, primitive-recursive-function, factorial, finite-product, prime-number, well-ordering-principle, even-and-odd, divisibility, divisibility-is-transitive, greatest-common-divisor, coprime-divides-product, division-theorem, ideal, ring-examples, comaximal-ideals, chinese-remainder-theorem-for-rings, injective-surjective-bijective, mathematical-induction, code-of-finite-sequence, pairing-on-nonnegative-integers]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Representability in Q 장, The Beta Function Lemma 절, Lemma beta 와 그 뒤 문단, Sunzi 의 정리, 관찰 rel-prime·less 와 그 증명, J·K·L 과 β 의 정의, Lemma 의 증명, content/incompleteness/representability-in-q/beta-function.tex:22–46, 61–110, 124–172"
    checked: original
    note: "(3)의 첫 문장은 출처의 Lemma beta(22–28행)의 첫 부분이다. Lemma 의 둘째 부분 'Moreover, β can be defined from the basic functions using just composition and regular minimization' 은 이 항목의 진술에 없다. 출처는 수 m = lcm(1, …, j)(83행, 증명에서는 d_1, 154행)를 쓰고, 이 항목은 j! 을 쓴다. 증명에서 쓰는 것은 1 이상 j 이하인 수가 모두 이 수를 나눈다는 것뿐이다. 출처의 서로소 증명(98–108행)은 두 수를 함께 나누는 소수 p 로 하고, (3)의 증명은 최대공약수와 coprime-divides-product 로 한다. 출처의 Sunzi 의 정리(61–70행)는 자연수에 대한 진술이고 증명 없이 쓰인다. 이 항목은 환 ℤ 위의 중국인의 나머지 정리로 정수 해를 얻은 뒤 x_0⋯x_n 으로 나눈 나머지로 0 이상인 해를 얻는다. 출처는 161행에서 a_i = rem(1+(i+1)d_1, d_0) 인 까닭을 'because d_1 is greater than a_i' 라고 적는다. 1+(i+1)d_1 > d_1 이므로 이것으로 나머지가 a_i 가 되는 조건 a_i < 1+(i+1)d_1 이 나온다. 출처의 짝짓기 J(x, y) = ½[(x+y)(x+y+1)] + x(127행)와 K, L(131–132행)은 이 항목의 cpair, cleft, cright 이고, (1), (2)는 이것들을 쓰는 데 필요한 성질을 진술하고 증명한 것이다. 출처의 β 는 세 자리 β*(d_0, d_1, i) = rem(1+(i+1)d_1, d_0) 를 거쳐 β(d, i) = β*(K(d), L(d), i) 로 정해지고(145–149행), 이 항목은 β 를 직접 정한다. 증인을 d = J(d_0, d_1) 로 잡는 것(165행)은 이 항목과 같다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. j! 법의 서로소 논법과 예 d = cpair(65, 6) = 2621, j 를 쓴 반례를 다시 계산"
---

:::statement
나누어떨어짐 $a \mid b$는 [[divisibility|나누어떨어짐]]의 것이고, $\gcd$와 서로소는 [[greatest-common-divisor|최대공약수]]의 것이며, 계승 $j!$은 [[factorial|계승]]의 것이다. $\operatorname{rem}(x, y)$는 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (2)의 것으로, $x \ge 1$이면 $y$를 $x$로 나눈 나머지이고 $\operatorname{rem}(0, y) = y$이다. $k$자리 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. 아래에서 $a, b, d, i \in \mathbb{Z}_{\ge 0}$이다.

**칸토어 짝짓기.** $(a + b)(a + b + 1)$은 짝수이므로(아래 증명)
$$
\operatorname{cpair}(a, b) = \frac{(a + b)(a + b + 1)}{2} + a
$$
는 $0$ 이상인 정수이다. 이것으로 정한 $2$자리 함수 $\operatorname{cpair}$를 **칸토어 짝짓기**(Cantor pairing function)라 한다.

다음이 성립한다.

1. (전단사) $(a, b)$에서 값이 $\operatorname{cpair}(a, b)$인 함수 $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$은 [[injective-surjective-bijective|전단사]]이다. 그래서 $d$마다 $\operatorname{cpair}(a, b) = d$인 쌍 $(a, b)$가 하나뿐이고, 그 $a$와 $b$를 $\operatorname{cleft}(d)$, $\operatorname{cright}(d)$로 쓴다. 곧 $1$자리 함수 $\operatorname{cleft}$, $\operatorname{cright}$는 모든 $a$, $b$, $d$에서
   $$
   \begin{gathered}
   \operatorname{cpair}(\operatorname{cleft}(d), \operatorname{cright}(d)) = d, \\
   \operatorname{cleft}(\operatorname{cpair}(a, b)) = a, \\
   \operatorname{cright}(\operatorname{cpair}(a, b)) = b
   \end{gathered}
   $$
   를 만족한다. 또 $c \in \mathbb{Z}_{\ge 0}$에서 $c = \operatorname{cpair}(a, b)$인 것은 정확히 $c + c = (a + b)(a + b + 1) + a + a$일 때이다.
2. (크기) $a \le \operatorname{cpair}(a, b)$이고 $b \le \operatorname{cpair}(a, b)$이다. 따라서 $\operatorname{cleft}(d) \le d$이고 $\operatorname{cright}(d) \le d$이다.
3. (β 함수 보조정리) $2$자리 함수 $\beta$를
   $$
   \begin{aligned}
   &\beta(d, i) \\
   &= \operatorname{rem}(1 + (i + 1) \cdot \operatorname{cright}(d), \\
   &\qquad \operatorname{cleft}(d))
   \end{aligned}
   $$
   로 정하고 **괴델의 β 함수**(Gödel's β function)라 한다. $n \ge 0$이 정수이고 $i \in \{0, \dots, n\}$마다 $a_i \in \mathbb{Z}_{\ge 0}$이 정해져 있으면, $0 \le i \le n$인 모든 $i$에서 $\beta(d, i) = a_i$인 $d \in \mathbb{Z}_{\ge 0}$이 있다.

   더 자세히, $j$가 $j \ge 1$, $j \ge n$이고 모든 $i \le n$에서 $a_i < j$인 정수이면(그런 $j$는 늘 있다), $N = j!$와 $x_i = 1 + (i + 1)N$($0 \le i \le n$)에 대해 다음이 성립한다.
   - (i) $0 \le i < k \le n$이면 $\gcd(x_i, x_k) = 1$이다.
   - (ii) 모든 $i \le n$에서 $a_i < x_i$이다.
   - (iii) 모든 $i \le n$에서 $x_i \mid d_0 - a_i$인 $d_0 \in \mathbb{Z}_{\ge 0}$이 있고, 그런 $d_0$마다 $d = \operatorname{cpair}(d_0, N)$이 모든 $i \le n$에서 $\beta(d, i) = a_i$를 만족한다.
:::

:::english
The **Cantor pairing function** $\operatorname{cpair}(a, b) = \frac{(a+b)(a+b+1)}{2} + a$ is a bijection $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$; write $\operatorname{cleft}$, $\operatorname{cright}$ for the components of its inverse. Both components of a pair are at most the pair, and $c = \operatorname{cpair}(a, b)$ iff $c + c = (a+b)(a+b+1) + a + a$.

**Gödel's β function** is $\beta(d, i) = \operatorname{rem}(1 + (i+1)\operatorname{cright}(d), \operatorname{cleft}(d))$. For every finite sequence $a_0, \dots, a_n$ of nonnegative integers there is $d$ with $\beta(d, i) = a_i$ for all $i \le n$. More precisely, if $j \ge 1$, $j \ge n$ and every $a_i < j$, then the numbers $x_i = 1 + (i+1) j!$ are pairwise coprime and exceed the $a_i$, there is $d_0 \ge 0$ with $x_i \mid d_0 - a_i$ for all $i$, and $d = \operatorname{cpair}(d_0, j!)$ works.
:::

## 직관

$d$는 유한열 $a_0, \dots, a_n$을 하나의 수로 담은 것이고, $\beta(d, i)$는 그 $i$번째 항을 꺼냅니다. [[code-of-finite-sequence|유한열의 부호]]도 열을 한 수에 담지만, 그 짝짓기 $\operatorname{pair}(a, b) = 2^a(2b + 1) - 1$에는 거듭제곱이 들어 있습니다. β 함수는 덧셈, 곱셈, 나머지와, 덧셈과 곱셈으로 정한 칸토어 짝짓기만으로 열을 꺼냅니다.

담는 방법은 나머지입니다. 서로소인 법 $x_0, \dots, x_n$을 골라 두면 중국인의 나머지 정리가 "각 $x_i$로 나눈 나머지가 $a_i$인 수 $d_0$"을 줍니다. 법 $x_i = 1 + (i + 1) \cdot j!$은 하나의 수 $j!$로 모두 정해지므로, $d_0$과 $j!$ 두 수를 짝짓기로 묶으면 열 전체가 한 수 $d$에 담깁니다. $j!$이 $1$부터 $j$까지를 모두 나누는 것이 법들을 서로소로 만듭니다. 두 법을 함께 나누는 수는 그 차 $(k - i) \cdot j!$을 나누는데, $j!$과는 서로소이므로 $k - i \le n \le j$를 나누게 되고, 그러면 서로소인 $j!$도 나누게 되어 $1$일 수밖에 없기 때문입니다.

## 증명

:::idea
(1)은 $T(s) = s(s + 1)/2$가 $T(s + 1) = T(s) + s + 1$로 늘어나서 $d$마다 $T(s) \le d < T(s + 1)$인 $s$가 하나뿐이라는 것에서 나온다. (3)은 법 $x_i$가 쌍마다 서로소임을 최대공약수로 보이고, 환 $\mathbb{Z}$의 중국인의 나머지 정리로 정수 해를 얻은 뒤 법들의 곱으로 나눈 나머지로 $0$ 이상인 해를 얻는다. 나머지가 $a_i$라는 것은 나눗셈 정리의 유일성이다.
:::

:::proof
정수의 순서와 부등식은 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8)로 다룬다. 정수끼리의 곱과 합이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실이다.

**짝수.** $s \in \mathbb{Z}_{\ge 0}$이면 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 $s$는 짝수이거나 홀수이다. $s = 2c$이면 $s(s + 1) = 2 \cdot c(s + 1)$이고, $s = 2c + 1$이면 $s + 1 = 2(c + 1)$이므로 $s(s + 1) = 2 \cdot s(c + 1)$이다. 어느 경우든 $T(s) = s(s + 1)/2$는 $0$ 이상인 정수이다(이 이름 $T$는 이 증명에서만 쓴다). $s = a + b$로 두면 $\operatorname{cpair}(a, b) = T(a + b) + a$이다.

**$T$의 성질.** $T(0) = 0$이고 $T(s + 1) = \frac{(s + 1)(s + 2)}{2} = \frac{s(s + 1)}{2} + \frac{2(s + 1)}{2} = T(s) + s + 1$이다. 그래서 $T(s) < T(s + 1)$이고, [[mathematical-induction|수학적 귀납법]]으로 $s \le s'$이면 $T(s) \le T(s')$이며, $T(s) \ge s$이다($T(0) = 0$, $T(s + 1) = T(s) + s + 1 \ge s + 1$).

**(1)** 전사: $d$가 주어졌다고 하자. $S = \{s \in \mathbb{Z}_{\ge 0} : d < T(s + 1)\}$은 $T(d + 1) = T(d) + d + 1 \ge d + 1 > d$이므로 $d$를 원소로 갖고, $0$이 하계이다. 정렬 원리의 (가)에 의해 $S$의 최소 원소 $n$이 있다. $n = 0$이면 $T(n) = 0 \le d$이고, $n \ge 1$이면 $n - 1 \notin S$이므로 $T(n) \le d$이다. 그래서 $T(n) \le d < T(n) + n + 1$이고, $a = d - T(n)$은 $0 \le a \le n$을 만족하며 $b = n - a \ge 0$이다. $a + b = n$이므로 $\operatorname{cpair}(a, b) = T(n) + a = d$이다.

단사: $\operatorname{cpair}(a, b) = \operatorname{cpair}(a', b') = d$이고 $s = a + b$, $s' = a' + b'$라 하자. $0 \le a \le s$이므로 $T(s) \le d \le T(s) + s < T(s + 1)$이고, 같은 까닭으로 $T(s') \le d < T(s' + 1)$이다. $s < s'$였다면 $s + 1 \le s'$이므로 $T(s + 1) \le T(s') \le d < T(s + 1)$이 되어 어긋난다. $s' < s$도 같으므로 $s = s'$이다. 그러면 $a = d - T(s) = a'$이고 $b = s - a = s' - a' = b'$이다.

전단사이므로 $d$마다 $\operatorname{cpair}(a, b) = d$인 쌍이 하나뿐이고, 세 등식은 $\operatorname{cleft}$, $\operatorname{cright}$의 정의 그대로이다. 마지막 문장: $c = \operatorname{cpair}(a, b)$인 것은 정확히 $c = T(a + b) + a$일 때이고, 양변을 두 배 하면 이것은 정확히 $c + c = (a + b)(a + b + 1) + a + a$일 때이다.

**(2)** $T(a + b) \ge 0$이므로 $a \le T(a + b) + a = \operatorname{cpair}(a, b)$이다. $T(a + b) \ge a + b \ge b$이므로 $b \le \operatorname{cpair}(a, b)$이다. $d = \operatorname{cpair}(\operatorname{cleft}(d), \operatorname{cright}(d))$이므로 둘째 문장이 따른다.

**(3)** 먼저 그런 $j$가 있다는 것을 $n$에 대한 귀납으로 보인다. $n = 0$이면 $j = a_0 + 1$이 조건을 만족한다. $n$에서 성립하고 $a_0, \dots, a_{n+1}$이 주어졌다고 하자. $a_0, \dots, a_n$에 대한 $j$에서 $j' = j + a_{n+1} + 1$로 두면 $j' \ge j + 1 \ge n + 1$, $j' > a_{n+1}$이고, $i \le n$에서 $a_i < j < j'$이다.

이제 $j$, $N$, $x_i$를 진술과 같이 두자. [[factorial|계승]]의 (2)에 의해 $N$은 양의 정수이고 $1 \le e \le j$인 모든 정수 $e$에서 $e \mid N$이다. 특히 $j \mid N$이므로 $j$는 $N$의 양의 약수이고, [[prime-number|소수]]의 진술에 의해 $j \le N$이다. 또 $x_i \ge 1 + N \ge 2$이다.

(i) $0 \le i < k \le n$이라 하고 $g = \gcd(x_i, x_k)$로 두자. [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $g \ge 1$이다. 먼저 $\gcd(g, N) = 1$이다. $e$가 $g$와 $N$의 공약수이면 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $e \mid x_i$이고, $x_i = e c_1$, $N = e c_2$인 정수 $c_1$, $c_2$에서 $1 = x_i - (i + 1)N = e(c_1 - (i + 1)c_2)$이다. $e > 0$이면 $e$는 $1$의 양의 약수이므로 $e \le 1$이고, $e \le 0$이면 당연히 $e \le 1$이다. $1$은 공약수이므로 $\gcd(g, N) = 1$이다. 다음으로 $x_i = g c_3$, $x_k = g c_4$인 정수에서 $(k - i)N = x_k - x_i = g(c_4 - c_3)$이므로 $g \mid N(k - i)$이고, [[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]에 의해 $g \mid k - i$이다. $k - i$는 자연수이고 $g$는 그 양의 약수이므로 소수의 진술에 의해 $g \le k - i \le n \le j$이고, 계승의 (2)에 의해 $g \mid N$이다. 그러면 $g$는 $g$와 $N$의 공약수이므로 $g \le \gcd(g, N) = 1$이고, $g = 1$이다.

(ii) $a_i < j \le N < 1 + (i + 1)N = x_i$이다.

(iii) 환 $\mathbb{Z}$([[ring-examples|환의 예]]의 (1))에서 주 아이디얼 $x_i\mathbb{Z} = \{x_i c : c \in \mathbb{Z}\}$([[ideal|아이디얼]]의 (7))를 생각한다. (i)과 [[comaximal-ideals|서로소인 아이디얼]]의 (5)에 의해 $n + 1$개의 아이디얼 $x_0\mathbb{Z}, \dots, x_n\mathbb{Z}$는 쌍마다 서로소이다. [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)를 $R = \mathbb{Z}$, 아이디얼의 열 $x_0\mathbb{Z}, \dots, x_n\mathbb{Z}$, 원소의 열 $a_0, \dots, a_n$에 쓰면, 모든 $i$에서 $z - a_i \in x_i\mathbb{Z}$, 곧 $x_i \mid z - a_i$인 정수 $z$가 있다. 이 $z$는 음수일 수 있다.

[[finite-product|유한 곱]]의 (P5)에 의해 $P = x_0 x_1 \cdots x_n$은 양의 정수이고, (P4)에 의해 모든 $i$에서 $x_i \mid P$이다. [[division-theorem|나눗셈 정리]]로 $z = qP + d_0$, $0 \le d_0 < P$인 정수 $q$, $d_0$을 잡는다. $z - a_i = x_i c$, $P = x_i e$인 정수 $c$, $e$에서 $d_0 - a_i = (z - a_i) - qP = x_i(c - qe)$이므로 $x_i \mid d_0 - a_i$이다. 이 $d_0$은 $0$ 이상이다.

이제 $d_0 \in \mathbb{Z}_{\ge 0}$이 모든 $i$에서 $x_i \mid d_0 - a_i$를 만족한다고 하고 $d = \operatorname{cpair}(d_0, N)$으로 두자. (1)에 의해 $\operatorname{cleft}(d) = d_0$, $\operatorname{cright}(d) = N$이므로 $\beta(d, i) = \operatorname{rem}(x_i, d_0)$이다. $x_i \ge 1$이므로 이것은 $d_0$을 $x_i$로 나눈 나머지이다. 한편 $d_0 - a_i = x_i c_i$인 정수 $c_i$에서 $d_0 = c_i x_i + a_i$이고 (ii)에 의해 $0 \le a_i < x_i$이므로, 나눗셈 정리의 유일성에 의해 그 나머지는 $a_i$이다. 곧 $\beta(d, i) = a_i$이다.

첫 문장은 이 세 가지에서 나온다.
:::

## 예시와 반례

:::example[열 2, 0 을 담는 수]
$n = 1$, $a_0 = 2$, $a_1 = 0$이라 하자. $j = 3$은 $j \ge n$이고 $a_0, a_1 < j$이므로 $N = 3! = 6$, $x_0 = 7$, $x_1 = 13$이다. $\gcd(7, 13) = 1$이고, $7$로 나눈 나머지가 $2$이고 $13$의 배수인 $0$ 이상 $91$ 미만의 수는 $13, 26, 39, 52, 65$의 나머지 $6, 5, 4, 3, 2$를 차례로 보면 $d_0 = 65$이다. 그러면
$$
\begin{aligned}
d &= \operatorname{cpair}(65, 6) \\
&= \frac{71 \cdot 72}{2} + 65 = 2621
\end{aligned}
$$
이고 $\beta(2621, 0) = \operatorname{rem}(7, 65) = 2$, $\beta(2621, 1) = \operatorname{rem}(13, 65) = 0$이다. $i > n$인 자리의 값 $\beta(d, i)$는 이 열이 정하지 않는다. 예컨대 $\beta(2621, 2) = \operatorname{rem}(19, 65) = 8$이다.

증명이 주는 $d$가 가장 작은 것은 아니다. $\operatorname{cpair}(5, 2) = \frac{7 \cdot 8}{2} + 5 = 33$이므로 $\beta(33, 0) = \operatorname{rem}(3, 5) = 2$, $\beta(33, 1) = \operatorname{rem}(5, 5) = 0$이다.
:::

:::example[칸토어 짝짓기의 값]
$a + b = s$인 쌍은 $T(s) = s(s + 1)/2$부터 $T(s) + s$까지의 값을 $a = 0, 1, \dots, s$의 차례로 받는다. 그래서
$$
\begin{gathered}
\operatorname{cpair}(0, 0) = 0, \\
\operatorname{cpair}(0, 1) = 1, \quad \operatorname{cpair}(1, 0) = 2, \\
\operatorname{cpair}(0, 2) = 3, \quad \operatorname{cpair}(1, 1) = 4, \\
\operatorname{cpair}(2, 0) = 5
\end{gathered}
$$
이고, 거꾸로 $\operatorname{cleft}(4) = 1$, $\operatorname{cright}(4) = 1$, $\operatorname{cleft}(5) = 2$, $\operatorname{cright}(5) = 0$이다.
:::

:::counterexample[j! 대신 j 를 쓰면 법이 서로소가 아닐 수 있다]
$n = 3$, $(a_0, a_1, a_2, a_3) = (0, 0, 1, 0)$이고 $j = 3$이라 하자. $N = 3! = 6$ 대신 $N = j = 3$을 쓰면 법은 $x_i = 1 + 3(i + 1)$, 곧 $4, 7, 10, 13$이고 $\gcd(4, 10) = 2$이다. 이때 $4 \mid d_0 - 0$이고 $10 \mid d_0 - 1$인 정수 $d_0$은 없다. 앞의 것은 $d_0$이 짝수라는 것이고 뒤의 것은 $d_0$이 홀수라는 것이기 때문이다. (3)의 (i)의 증명에서 $N$이 $1, \dots, j$를 모두 나눈다는 것을 쓰는 까닭이 여기에 있다. $N = 3! = 6$이면 법은 $7, 13, 19, 25$로 쌍마다 서로소이다.
:::

## 확인 질문

:::check[$a_0 = 0$ 하나뿐인 열($n = 0$)에서 증명이 주는 $d$는 무엇인가?]
$j = 1$로 둘 수 있고 $N = 1! = 1$, $x_0 = 2$입니다. $2 \mid d_0 - 0$인 $d_0$으로 $0$을 잡으면 $d = \operatorname{cpair}(0, 1) = 1$이고, $\beta(1, 0) = \operatorname{rem}(2, 0) = 0$입니다.
:::

:::check[(1)의 마지막 문장에서 $c + c$와 $a + a$로 적는 까닭은?]
정의의 $\frac{1}{2}$을 쓰지 않고 덧셈과 곱셈만으로 "$c$가 $a$와 $b$의 짝이다"를 적기 위해서입니다. 이렇게 적으면 같음과 덧셈·곱셈만으로 이 조건을 판정할 수 있습니다.
:::
