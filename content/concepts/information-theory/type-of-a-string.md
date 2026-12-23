---
title: 기호열의 유형과 유형류
title_en: Types and Type Classes of Strings
aliases: [유형, 유형류, n-유형, 경험 분포, type, type class, empirical distribution, method of types]
kind: definition
field: information-theory
msc: ["94A15", "60F10"]
level: undergrad
summary: 길이 n 인 기호열에서 글자마다 나오는 횟수를 n 으로 나누면 글자 위의 확률 질량 함수가 된다. 이것을 기호열의 유형이라 하고, 유형이 같은 기호열을 모은 것을 유형류라 한다. 유형류들은 길이 n 인 기호열 전체의 분할이고, 같은 유형류에 드는 기호열은 어느 분포에서나 확률이 같다. 유형류의 크기는 계승으로 적힌다.
requires: [set, function, image-and-preimage, injective-surjective-bijective, inverse-function, function-composition, finite-set, number-of-elements-is-unique, image-of-finite-set, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, sum-over-a-finite-set, factorial-from-zero, binomial-coefficient, multiset, words-with-prescribed-letter-counts, natural-logarithm, exponential-function, laws-of-exponential-function, discrete-probability-space, entropy-of-a-finite-distribution, self-information-and-aep, relative-entropy, binomial-distribution]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "2절 (2.1), (2.2) (p.17), 3절 (3.2)–(3.7) (p.32), (3.10), (3.11), Exercise 3.1 (p.33), (3.31) (p.35), 5절 (5.11) (p.43), (5.21) (p.44), (5.30), (5.32), (5.33) (p.45)"
    checked: original
    note: "출처의 L_N(σ)(3.2)가 이 항목의 유형이고, 출처는 이것을 'empirical measure' 라 부른다. 출처의 Prob_N(A)(3.4)가 PM_n(A), T_N(p)(3.6)가 Tc_n(p)이다. 출처도 p 가 Prob_N(A)의 원소가 아니면 T_N(p)가 공집합이라고 적는다. (3)의 계승 꼴은 (3.10)이고, 출처는 자리를 바꾸는 치환의 군에서 σ 를 바꾸지 않는 치환의 군으로 세는 길을 (3.11)로 보인 뒤 독자 나름의 증명을 Exercise 3.1 로 묻는다. 이 항목은 글자의 개수가 정해진 단어의 개수를 옮겨 온다. (6)의 셋째 식은 (5.32)의 가운데 식에 쓰인 곱이다. (4)의 (i)의 분할은 (5.30)이고, (4)의 (ii)는 (5.21)의 첫 등식에 쓰인다. 예시 '글자가 둘인 경우'에서 유형을 1 의 비율로 적는 것은 (5.11)과 같다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/types.v:56–59 (type), 98–111 (type_of_tuple), 248–271 (type_enum_f, type_enumP), 324 (typed_tuples), 336 (type_numocc), 395 (typed_tuples_not_empty_alt), 402 (tuple_dist_type), 520 (perm_tuple_in_Ttuples)"
    checked: original
    note: "출처는 n 으로 나눈 꼴의 값을 갖는 분포를 'type' 이라 정의하고(56–59행), 기호열에서 글자의 횟수를 세어 유형을 만들며(98–111행), n 이 0 이 아니면 유형류가 비지 않음을 증명한다(395행). 402행은 (6)의 셋째 식에서 분포가 유형 자신인 경우이다. 합이 n 인 횟수의 함수를 모두 늘어놓아 유형을 빠짐없이 한 번씩 얻는다는 것(248–271행)은 (2)와 같은 대응이다. 자리를 바꾸어도 유형류에 드는지가 달라지지 않는다는 것(520행)은 직관의 첫 문단에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$와 $\operatorname{supp} p$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. $A^n$, $x \in A^n$의 $i$에서의 값 $x_i$, 함수 $q^n$은 [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 것이고, "지배된다"는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, 원소의 개수는 실수로도 본다. $0$ 이상인 정수의 계승은 [[factorial-from-zero|0부터의 계승]]의 것이고($0! = 1$), $C(m, j)$는 [[binomial-coefficient|이항계수]]이며, 실수의 거듭제곱과 유한 곱은 [[power-of-a-real-number|실수의 거듭제곱]]($0^0 = 1$)과 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. $A$는 공집합이 아닌 유한집합이고 $n$은 자연수이다.

**유형.** $x \in A^n$과 $a \in A$에 대하여 $a$가 $x$에 나오는 횟수를
$$
k_x(a) = |\{i \in \{1, \dots, n\} : x_i = a\}|
$$
로 쓴다. $a$에서의 값이
$$
t_x(a) = \frac{k_x(a)}{n}
$$
인 함수 $t_x : A \to \mathbb{R}$를 기호열 $x$의 **유형**(type)이라 한다.

**$n$-유형과 유형류.** $t \in \operatorname{PM}(A)$이고 모든 $a \in A$에서 $n\,t(a)$가 정수일 때 $t$를 **$n$-유형**($n$-type)이라 하고, $n$-유형 전체의 집합을 $\operatorname{PM}_n(A)$로 쓴다. $t \in \operatorname{PM}(A)$일 때
$$
\operatorname{Tc}_n(t) = \{x \in A^n : t_x = t\}
$$
를 $t$의 **유형류**(type class)라 한다.

**확률.** $q \in \operatorname{PM}(A)$이면 이산 확률공간 $(A^n, q^n)$의 확률을 $P_q^n$으로 쓴다. 정보량의 평균과 점근 등분배에서 $P^n$으로 쓴 것에 분포 $q$를 밝혀 적은 것이다.

다음이 성립한다. (3)과 (6)에서 $r = |A|$이고, $a_1, \dots, a_r$는 $A$의 원소를 빠짐없이 한 번씩 늘어놓은 열이다.

1. (개수의 합) $x \in A^n$이라 하자.
   - (i) $k_x(a)$는 $0$ 이상 $n$ 이하인 정수이고 $\sum_{a \in A} k_x(a) = n$이다.
   - (ii) $t_x \in \operatorname{PM}_n(A)$이고, $\operatorname{supp} t_x$는 $x$에 나오는 글자 전체의 집합이다. 따라서 $|\operatorname{supp} t_x| \le n$이다.
2. ($n$-유형 알아보기) $k$가 크기가 $n$인 $A$ 위의 [[multiset|중복집합]]이면, 곧 $k : A \to \mathbb{R}$의 값이 $0$ 이상인 정수이고 $\sum_{a \in A} k(a) = n$이면, $a$에서의 값이 $k(a)/n$인 함수는 $n$-유형이다. $k$에 이 함수를 대응시키는 것은 크기가 $n$인 $A$ 위의 중복집합 전체에서 $\operatorname{PM}_n(A)$로의 전단사이다.
3. (유형류의 원소) $t \in \operatorname{PM}(A)$라 하자.
   - (i) $\operatorname{Tc}_n(t) \ne \emptyset$인 것은 정확히 $t$가 $n$-유형일 때이다.
   - (ii) $t$가 $n$-유형이고 $k_i = n\,t(a_i)$, $s_i = k_1 + \cdots + k_i$이면
     $$
     \begin{aligned}
     &|\operatorname{Tc}_n(t)| \\
     &= C(s_1, k_1)\,C(s_2, k_2) \\
     &\quad \cdots C(s_r, k_r)
     \end{aligned}
     $$
     이고
     $$
     |\operatorname{Tc}_n(t)| \cdot k_1!\,k_2! \cdots k_r! = n!
     $$
     이다.
4. (분할)
   - (i) $\operatorname{PM}_n(A) = \{t_x : x \in A^n\}$이고 이것은 공집합이 아닌 유한집합이다. $A^n$의 원소 $x$는 유형류 $\operatorname{Tc}_n(t)$($t \in \operatorname{PM}_n(A)$) 가운데 정확히 하나, 곧 $\operatorname{Tc}_n(t_x)$에 든다.
   - (ii) $q \in \operatorname{PM}(A)$이고 $E \subseteq \operatorname{PM}(A)$이면
     $$
     \begin{aligned}
     &P_q^n(\{x \in A^n : t_x \in E\}) \\
     &= \sum_{t \in E \cap \operatorname{PM}_n(A)} P_q^n(\operatorname{Tc}_n(t))
     \end{aligned}
     $$
     이다.
5. (자리에 대한 합과 글자에 대한 합) $x \in A^n$이고 $u : A \to \mathbb{R}$가 함수이면
   $$
   \sum_{i=1}^{n} u(x_i) = n \sum_{a \in A} t_x(a)\,u(a)
   $$
   이다.
6. (기호열의 확률) $q \in \operatorname{PM}(A)$이고 $x \in A^n$이라 하자.
   - (i) $q^n(x) > 0$인 것은 정확히 $t_x$가 $q$로 지배될 때이다.
   - (ii) $t_x$가 $q$로 지배되면
     $$
     L = \sum_{a \in \operatorname{supp} t_x} t_x(a) \ln q(a)
     $$
     로 둘 때 $q^n(x) = \exp(nL)$이다.
   - (iii) $k_i = k_x(a_i)$이면
     $$
     \begin{aligned}
     &q^n(x) \\
     &= q(a_1)^{k_1}\,q(a_2)^{k_2} \cdots q(a_r)^{k_r}
     \end{aligned}
     $$
     이다. 특히 유형이 같은 두 기호열의 확률은 같다.
:::

:::english
$\operatorname{PM}(A)$ and $\operatorname{supp} p$ are as in the entry on the entropy of a finite distribution. The set $A^n$, the value $x_i$ of $x \in A^n$ at $i$, and the function $q^n$ are as in the entry on the asymptotic equipartition property, and "dominated" is as in the entry on relative entropy. Sums are over finite sets, and numbers of elements are also regarded as real numbers. The factorial of a nonnegative integer satisfies $0! = 1$, $C(m, j)$ is the binomial coefficient, and powers of real numbers satisfy $0^0 = 1$. $A$ is a nonempty finite set and $n$ is a natural number.

**Types.** For $x \in A^n$ and $a \in A$, the number of occurrences of $a$ in $x$ is written
$$
k_x(a) = |\{i \in \{1, \dots, n\} : x_i = a\}|.
$$
The function $t_x : A \to \mathbb{R}$ whose value at $a$ is
$$
t_x(a) = \frac{k_x(a)}{n}
$$
is called the **type** of the string $x$.

**$n$-types and type classes.** If $t \in \operatorname{PM}(A)$ and $n\,t(a)$ is an integer for all $a \in A$, then $t$ is called an **$n$-type**; the set of all $n$-types is written $\operatorname{PM}_n(A)$. For $t \in \operatorname{PM}(A)$, the set
$$
\operatorname{Tc}_n(t) = \{x \in A^n : t_x = t\}
$$
is called the **type class** of $t$.

**Probability.** For $q \in \operatorname{PM}(A)$ the probability of the discrete probability space $(A^n, q^n)$ is written $P_q^n$. This is the $P^n$ of the entry on the asymptotic equipartition property with the distribution $q$ made explicit.

In (3) and (6), $r = |A|$ and $a_1, \dots, a_r$ is a list of the elements of $A$ in which each element occurs exactly once.

1. (Sum of the counts) Let $x \in A^n$.
   - (i) $k_x(a)$ is an integer with $0 \le k_x(a) \le n$, and $\sum_{a \in A} k_x(a) = n$.
   - (ii) $t_x \in \operatorname{PM}_n(A)$, and $\operatorname{supp} t_x$ is the set of letters occurring in $x$. Hence $|\operatorname{supp} t_x| \le n$.
2. (Recognizing $n$-types) If $k$ is a multiset on $A$ of size $n$, that is, if the values of $k : A \to \mathbb{R}$ are nonnegative integers and $\sum_{a \in A} k(a) = n$, then the function with value $k(a)/n$ at $a$ is an $n$-type. Sending $k$ to this function is a bijection from the set of multisets on $A$ of size $n$ to $\operatorname{PM}_n(A)$.
3. (Elements of a type class) Let $t \in \operatorname{PM}(A)$.
   - (i) $\operatorname{Tc}_n(t) \ne \emptyset$ exactly when $t$ is an $n$-type.
   - (ii) If $t$ is an $n$-type, $k_i = n\,t(a_i)$ and $s_i = k_1 + \cdots + k_i$, then
     $$
     \begin{aligned}
     &|\operatorname{Tc}_n(t)| \\
     &= C(s_1, k_1)\,C(s_2, k_2) \\
     &\quad \cdots C(s_r, k_r)
     \end{aligned}
     $$
     and
     $$
     |\operatorname{Tc}_n(t)| \cdot k_1!\,k_2! \cdots k_r! = n!.
     $$
4. (Partition)
   - (i) $\operatorname{PM}_n(A) = \{t_x : x \in A^n\}$, and this is a nonempty finite set. Every $x \in A^n$ belongs to exactly one of the type classes $\operatorname{Tc}_n(t)$ with $t \in \operatorname{PM}_n(A)$, namely $\operatorname{Tc}_n(t_x)$.
   - (ii) If $q \in \operatorname{PM}(A)$ and $E \subseteq \operatorname{PM}(A)$, then
     $$
     \begin{aligned}
     &P_q^n(\{x \in A^n : t_x \in E\}) \\
     &= \sum_{t \in E \cap \operatorname{PM}_n(A)} P_q^n(\operatorname{Tc}_n(t)).
     \end{aligned}
     $$
5. (Sums over positions and sums over letters) If $x \in A^n$ and $u : A \to \mathbb{R}$ is a function, then
   $$
   \sum_{i=1}^{n} u(x_i) = n \sum_{a \in A} t_x(a)\,u(a).
   $$
6. (Probability of a string) Let $q \in \operatorname{PM}(A)$ and $x \in A^n$.
   - (i) $q^n(x) > 0$ exactly when $t_x$ is dominated by $q$.
   - (ii) If $t_x$ is dominated by $q$ and
     $$
     L = \sum_{a \in \operatorname{supp} t_x} t_x(a) \ln q(a),
     $$
     then $q^n(x) = \exp(nL)$.
   - (iii) If $k_i = k_x(a_i)$, then
     $$
     \begin{aligned}
     &q^n(x) \\
     &= q(a_1)^{k_1}\,q(a_2)^{k_2} \cdots q(a_r)^{k_r}.
     \end{aligned}
     $$
     In particular two strings of the same type have the same probability.
:::

## 직관

긴 글을 받아 글자마다 몇 번 나왔는지만 세고 차례는 잊는다고 합시다. 남는 것은 글자들의 비율, 곧 유형입니다. 자리를 뒤섞어도 유형은 바뀌지 않습니다.

많은 것을 잊었지만, 글자를 같은 분포 $q$에서 독립으로 뽑은 열을 다룰 때는 잃은 것이 별로 없습니다. (6)에서 보듯 열의 확률은 글자마다의 횟수로만 정해지기 때문입니다. 그래서 $|A|^n$개의 열을 하나하나 보는 대신, 유형마다 확률이 같은 열들을 한 덩어리로 묶어 "몇 개인가"와 "하나의 확률이 얼마인가"를 따로 물을 수 있습니다. (4)는 이 묶음이 빠짐도 겹침도 없다는 말입니다.

유형은 두 가지 구실을 합니다. 열에서 얻은 통계이면서, 그 자체가 $A$ 위의 확률 질량 함수입니다. 그래서 유형의 엔트로피나, 유형과 $q$ 사이의 상대 엔트로피를 말할 수 있습니다.

## 성질의 증명

:::idea
$x$는 함수 $\{1, \dots, n\} \to A$이므로 자리들이 글자에 따라 조각으로 나뉜다. (1)과 (5)는 그 조각마다 더한 것이고, (6)은 (5)를 정보량에 쓴 것이다. (3)은 글자에 번호를 붙여 글자의 개수가 정해진 단어를 세는 문제로 옮긴다.
:::

:::hint
(3)의 둘째 식은 $0 \le k \le s$일 때 $C(s, k)\,k!\,(s - k)! = s!$이라는 식을 차례로 곱해서 얻는다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (6)"처럼 쓴다. $x \in A^n$과 $a \in A$에 대하여 $x^{-1}(\{a\}) = \{i : x_i = a\}$이므로 $k_x(a) = |x^{-1}(\{a\})|$이다.

**(5)의 증명.** $\{1, \dots, n\}$을 함수 $x$로 나눈 조각은 $x^{-1}(\{a\})$이고 그 위에서 $u(x_i)$는 $u(a)$로 일정하다. 합의 (6)과 (4)의 (iv)에 의해
$$
\sum_{i=1}^{n} u(x_i) = \sum_{a \in A} k_x(a)\,u(a)
$$
이고, $k_x(a) = n\,t_x(a)$이다.

**(1)의 증명.** (i) $x^{-1}(\{a\}) \subseteq \{1, \dots, n\}$이므로 $k_x(a)$는 $0$ 이상 $n$ 이하인 정수이다. 위의 식에서 $u$를 값이 $1$인 상수함수로 두면 합이 $n$이다. (ii) (i)에 의해 $t_x$의 값은 $0$ 이상이고 합은 $1$이며 $n\,t_x(a) = k_x(a)$는 정수이다. $t_x(a) > 0$인 것은 정확히 $x^{-1}(\{a\}) \ne \emptyset$일 때, 곧 $a$가 $x$의 값일 때이다. 따라서 $\operatorname{supp} t_x$는 $x$의 치역이고, [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 그 원소는 $n$개 이하이다.

**(2)의 증명.** $k(a)/n$은 $0$ 이상이고 그 합은 $1$이며 $n \cdot (k(a)/n) = k(a)$는 정수이다. 거꾸로 $t \in \operatorname{PM}_n(A)$이면 $a$에서의 값이 $n\,t(a)$인 함수는 값이 $0$ 이상인 정수이고 합이 $n$이다. 두 대응은 서로 역이다.

**(3)의 증명.** (i) $\operatorname{Tc}_n(t)$에 $x$가 있으면 $t = t_x$는 (1)에 의해 $n$-유형이다. 역은 (ii)에서 나온다.

(ii) $h(i) = a_i$인 $h : \{1, \dots, r\} \to A$는 전단사이다. $x \in A^n$에 $w = h^{-1} \circ x$를 대응시키는 것은 $A^n$에서 글자 $1, \dots, r$로 쓴 길이 $n$인 단어 전체로의 전단사이고, $x^{-1}(\{a_i\}) = w^{-1}(\{i\})$이다. 그러므로 $t_x = t$인 것은 정확히 모든 $i$에서 $|w^{-1}(\{i\})| = k_i$일 때이다. (2)에 의해 $k_i$는 $0$ 이상인 정수이고, 합의 (3)에 의해 $s_r = n$이다. [[words-with-prescribed-letter-counts|글자의 개수가 정해진 단어]]의 (3)에 의해 그런 $w$는 첫 식의 오른쪽만큼 있다. $0 \le k_i \le s_i$이므로 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(s_i, k_i)$는 모두 자연수이고, 따라서 $\operatorname{Tc}_n(t) \ne \emptyset$이다. 이것으로 (i)의 역도 보였다.

$0 \le k \le s$인 정수 $k$, $s$에서
$$
C(s, k)\,k!\,(s - k)! = s!
$$
이다. $1 \le k \le s - 1$이면 이항계수의 (6)이고, $k = 0$이거나 $k = s$이면 $C(s, k) = 1$, $0! = 1$이므로 양쪽이 $s!$이다. 이제 $1 \le i \le r$에서
$$
\begin{aligned}
&C(s_1, k_1) \cdots C(s_i, k_i) \\
&\quad \cdot k_1! \cdots k_i! = s_i!
\end{aligned}
$$
임을 $i$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $i = 1$이면 $s_1 = k_1$이고 $C(k_1, k_1) = 1$이므로 성립한다. $i < r$에서 성립하면 $s_i = s_{i+1} - k_{i+1}$이므로, 양변에 $C(s_{i+1}, k_{i+1})\,k_{i+1}!$을 곱하면 오른쪽이
$$
\begin{aligned}
&C(s_{i+1}, k_{i+1})\,k_{i+1}! \\
&\quad \cdot (s_{i+1} - k_{i+1})! = s_{i+1}!
\end{aligned}
$$
이다. $i = r$로 두면 둘째 식이다.

**(4)의 증명.** (i) (1)에 의해 모든 $t_x$는 $\operatorname{PM}_n(A)$의 원소이고, (3)의 (i)에 의해 $n$-유형은 모두 어떤 $t_x$이다. $A^n$은 공집합이 아닌 유한집합이므로 유한집합의 상의 (1)에 의해 $\operatorname{PM}_n(A)$도 그렇다. $x \in \operatorname{Tc}_n(t)$인 것은 정확히 $t = t_x$일 때이므로 끝 문장이 성립한다.

(ii) [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 확률은 $q^n$의 유한 합이다. $\{x : t_x \in E\}$에서 유한집합 $E \cap \operatorname{PM}_n(A)$로 가는 함수 $x$에 $t_x$를 대응시키는 것의 조각은 $\operatorname{Tc}_n(t)$이므로 합의 (6)이 주장을 준다. $E$에 $n$-유형이 없으면 양쪽이 $0$이다.

**(6)의 증명.** (i) 정보량의 평균과 점근 등분배의 (1)의 (ii)에 의해 $q^n(x) > 0$인 것은 정확히 $x$에 나오는 글자마다 $q$의 값이 양수일 때이다. (1)의 (ii)에 의해 이것은 $\operatorname{supp} t_x \subseteq \operatorname{supp} q$, 곧 $t_x$가 $q$로 지배된다는 것이다.

(ii) 같은 항목의 (2)에 의해 $q^n(x) = \exp(-\sum_{i=1}^{n} \iota_q(x_i))$이고, (5)에 의해 이것은
$$
\exp\Bigl(-n \sum_{a \in A} t_x(a)\,\iota_q(a)\Bigr)
$$
이다. $\operatorname{supp} t_x$ 밖의 항은 $0$이고, $a \in \operatorname{supp} t_x$이면 $q(a) > 0$이므로 $\iota_q(a) = -\ln q(a)$이다. 합의 (5)의 (iii)에 의해 주장이 나온다.

(iii) $q^n(x) = 0$이면 (i)에 의해 $k_i \ge 1$이고 $q(a_i) = 0$인 $i$가 있다. 이때 $q(a_i)^{k_i} = 0$이므로 유한 곱의 (5)에 의해 오른쪽도 $0$이다. $q^n(x) > 0$이라 하자. $k_i \ge 1$이면 $q(a_i) > 0$이고 [[exponential-function|지수함수]]의 (1)과 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)에 의해 $q(a_i)^{k_i} = \exp(k_i \ln q(a_i))$이다. $k_i = 0$이면 $q(a_i)^{k_i} = 1 = \exp(0)$이다. $c_i$를 $k_i \ge 1$이면 $k_i \ln q(a_i)$, $k_i = 0$이면 $0$이라 하면, 덧셈 법칙의 (1)을 되풀이해 오른쪽은 $\exp(c_1 + \cdots + c_r)$이다. $k_i = n\,t_x(a_i)$이므로 이것은 (ii)의 오른쪽이다. 유형이 같으면 $k_i$가 모두 같으므로 끝 문장이 성립한다.
:::

## 예시와 반례

:::example[길이 6인 기호열]
$A = \{a, b, c\}$이고 $x = (b, a, a, c, a, b)$라 합시다. $k_x(a) = 3$, $k_x(b) = 2$, $k_x(c) = 1$이므로 유형은 $t_x = (1/2, 1/3, 1/6)$입니다. 유형류의 원소는
$$
\frac{6!}{3!\,2!\,1!} = \frac{720}{12} = 60
$$
개입니다. $q = (1/2, 1/4, 1/4)$이면 이 $60$개의 열은 모두 확률이 $\frac{1}{8} \cdot \frac{1}{16} \cdot \frac{1}{4} = \frac{1}{512}$입니다.
:::

:::example[글자가 둘인 경우]
$A = \{0, 1\}$이면 유형은 $1$의 비율 $t(1) = j/n$으로 정해지고, 유형류는 $1$이 꼭 $j$번 나오는 열 전체입니다. 그 원소는 $C(n, j)$개입니다. $q(1) = p$인 분포에서 유형류의 확률은 $C(n, j)\,p^j(1 - p)^{n-j}$이고, 이것은 [[binomial-distribution|이항분포]]의 값입니다.
:::

:::counterexample[길이에 맞지 않는 확률 질량 함수]
$t = (1/2, 1/2)$는 $n$이 짝수일 때만 $n$-유형입니다. $n = 3$이면 $3 \cdot \frac{1}{2}$이 정수가 아니므로 $\operatorname{Tc}_3(t) = \emptyset$입니다. $t(a) = \frac{1}{2}\sqrt{2}$인 $t$처럼 값에 무리수가 있으면 어느 $n$에서도 $n$-유형이 아닙니다.
:::

:::counterexample[독립이 아닌 열에서 유형만 보는 경우]
$\{0, 1\}^2$ 위의 확률 질량 함수 $m$을 $m(0, 1) = 1$, 나머지 열에서 $0$으로 정합시다. $(0, 1)$과 $(1, 0)$은 유형이 같지만 확률은 $1$과 $0$입니다. (6)은 $q^n$ 꼴의 확률에 관한 말입니다.
:::

## 확인 질문

:::check[$n = 1$이면 유형과 유형류는 무엇인가?]
$x = (a)$의 유형은 $a$에서 $1$이고 다른 글자에서 $0$인 함수입니다. $1$-유형은 이런 함수 $|A|$개이고 유형류마다 원소가 하나입니다.
:::

:::check[$|A| = 1$이면 어떤가?]
$A = \{a\}$이면 $A^n$의 원소는 $(a, \dots, a)$ 하나이고, 유형은 $t(a) = 1$ 하나입니다. (3)의 두 식은 $C(n, n) = 1$과 $1 \cdot n! = n!$입니다.
:::

:::check[유형이 $q$로 지배되지 않는 $x$에서 (6)의 (ii)의 식을 쓸 수 없는 까닭은?]
$x$에 나오는 글자 가운데 $q(a) = 0$인 것이 있어 $\ln q(a)$가 정해지지 않습니다. 이때는 (iii)이 $q^n(x) = 0$을 줍니다.
:::
