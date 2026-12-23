---
title: 엔트로피의 연쇄 법칙
title_en: The Chain Rule for Entropy
aliases: [엔트로피의 연쇄 규칙, 조건부 연쇄 법칙, chain rule for entropy, conditional chain rule]
kind: theorem
field: information-theory
msc: ["94A17"]
level: undergrad
summary: 두 함수의 결합 엔트로피는 한 함수의 엔트로피와, 그것이 주어졌을 때 다른 함수의 조건부 엔트로피의 합이다. 조건이 하나 더 붙은 꼴과 함수가 여럿인 꼴을 증명하고, 함수를 합성했을 때의 엔트로피와 조건부 엔트로피의 부등식을 끌어낸다.
requires: [set, set-operations, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, mathematical-induction, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, finite-sum-of-reals, sum-over-a-finite-set, x-log-x-function, conditional-probability, random-variable-and-its-distribution, joint-distribution, independent-random-variables, entropy-of-a-finite-distribution, bounds-of-entropy, grouping-property-of-entropy, joint-and-conditional-entropy]
proof: full
sources:
  - ref: galvin-entropy-and-counting
    loc: "2.7절 Conditional entropy, Property 2.10 과 그 증명 (p.7); 2.9절 Property 2.13 (p.9), Exercise 2.17 (p.10)"
    checked: original
    note: "출처의 Property 2.10 이 (1)과 (3)의 F = {1, …, n} 인 경우이고, Property 2.13 이 (2)와, Z 를 조건으로 붙인 (3)이다. 출처는 두 함수의 경우만 증명하고 여러 함수의 경우는 귀납으로 따른다고 적으며, 조건부 꼴의 증명은 Exercise 2.17 로 남긴다. 두 함수의 경우의 출처 증명은 H(X, Y) − H(X)를 펴서 p(x, y) = p(x)p(y|x) 의 로그를 나누는 것이고, 이 항목은 같은 계산을 nlog 의 곱 공식으로 적었다. 출처 증명의 마지막 줄 'H(X|Y)' 는 H(Y|X) 여야 진술과 맞는다. 번호의 부분집합 F 로 적은 (3)은 출처가 시어러 보조정리를 증명하면서 쓰는 꼴(2.8절, p.8)이다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy.v:607 (chain_rule), 746 (chain_rule_multivar), 764 (chain_rule_corollary), 857 (joint_entropy_RV_comp), 1006 (chain_rule_rV)"
    checked: original
    note: "607행이 (1), 764행이 (2), 1006행이 (3)의 F = {1, …, n} 인 경우, 857행이 (4)의 (i)의 첫 등식에 해당한다. 746행은 길이 n + 1 인 열에서 첫째가 아닌 한 자리를 맨 뒤에 알아내는 꼴의 연쇄 법칙이다."
  - ref: pfr-lean-entropy
    loc: "PFR/ForMathlib/Entropy/Basic.lean:333 (entropy_prod_comp), 548 (chain_rule'), 575 (chain_rule), 613 (condEntropy_comp_self), 619 (cond_chain_rule'), 636 (cond_chain_rule), 644 (entropy_comp_le)"
    checked: original
    note: "548행과 575행이 (1)의 두 식, 619행과 636행이 (2)에 해당한다. 333행은 (4)의 (i)의 첫 등식, 613행은 (4)의 (ii)의 등식이다. 출처는 함수를 합성하면 엔트로피가 커지지 않는다는 것(644행)을 연쇄 법칙에서 얻는다."
  - ref: witten-mini-introduction-to-information-theory
    loc: "2.2절 Conditional Entropy, 식 (2.14) (p.5)"
    checked: original
    note: "출처의 (2.14)는 조건부 엔트로피의 정의식을 펴서 S_{XY} − S_Y 를 얻는 것이고, (1)과 같은 등식이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절의 Lemma 12.9, (12.47), (12.49)의 첫째 식 (p.119), Exercise 12.10 (p.119), (12.59) (p.120); 14절의 (14.4) 뒤의 문단 (p.139)"
    checked: original
    note: "출처는 확률공간의 유한 분할로 적는다. (12.47)이 (1), (12.49)의 첫째 식이 (4)의 (ii)의 부등식에 해당한다. 출처는 증명을 Exercise 12.10 으로 남긴다. (12.59)는 한 분할을 변환으로 되풀이해 옮긴 것들에 대한, (3)의 F = {1, …, n} 인 경우와 같은 꼴의 식이고 귀납으로 증명하라고 남긴다. p.139 는 고전적인 경우에 결합분포의 엔트로피가 주변분포의 엔트로피 이상이라는 것, 곧 (5)의 첫 부등식을 까닭과 함께 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
엔트로피 $\operatorname{H}(X)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 결합 엔트로피, 조건부 엔트로피와 그 줄여 쓴 기호, 번호로 묶은 함수 $X_F$, $\operatorname{supp} m_X$는 [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 것이다. $\varphi(X)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

$(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다. $S$, $T$, $U$는 집합이고 $X : \Omega \to S$, $Y : \Omega \to T$, $Z : \Omega \to U$는 값 전체의 집합이 유한집합인 함수이다. $n$은 자연수이고 $W$는 집합이며, $1 \le i \le n$인 정수 $i$마다 $X_i : \Omega \to W$는 값 전체의 집합이 유한집합인 함수이다. $F \subseteq \{1, \dots, n\}$과 $i \in F$에 대하여 $F_{<i} = \{j \in F : j < i\}$로 쓴다.

1. (두 함수)
   $$
   \begin{aligned}
   \operatorname{H}(X, Y) &= \operatorname{H}(Y) + \operatorname{H}(X \mid Y) \\
   &= \operatorname{H}(X) + \operatorname{H}(Y \mid X)
   \end{aligned}
   $$
   이다.
2. (조건부 꼴)
   $$
   \begin{aligned}
   &\operatorname{H}(X, Y \mid Z) \\
   &\quad = \operatorname{H}(Y \mid Z) + \operatorname{H}(X \mid Y, Z)
   \end{aligned}
   $$
   이다.
3. (여러 함수) 모든 $F \subseteq \{1, \dots, n\}$에서
   $$
   \begin{aligned}
   &\operatorname{H}(X_F) = \sum_{i \in F} \operatorname{H}(X_i \mid X_{F_{<i}}), \\
   &\operatorname{H}(X_F \mid Z) \\
   &\quad = \sum_{i \in F} \operatorname{H}(X_i \mid X_{F_{<i}}, Z)
   \end{aligned}
   $$
   이다. $F = \emptyset$이면 양변은 $0$이다. 특히 $F = \{1, \dots, n\}$이면
   $$
   \begin{aligned}
   &\operatorname{H}(X_1, \dots, X_n) = \operatorname{H}(X_1) \\
   &\quad + \sum_{i=2}^{n} \operatorname{H}(X_i \mid X_{\{1, \dots, i-1\}})
   \end{aligned}
   $$
   이다. $\operatorname{H}(X_i \mid X_{\{1, \dots, i-1\}})$을 $\operatorname{H}(X_i \mid X_1, \dots, X_{i-1})$로도 쓴다.
4. (함수를 합성한 것) $S'$이 집합이고 $\varphi : S \to S'$이 함수이면 다음이 성립한다.
   - (i) $\operatorname{H}(X, \varphi(X)) = \operatorname{H}(X)$이고 $\operatorname{H}(\varphi(X) \mid X) = 0$이다.
   - (ii) $\operatorname{H}(X) = \operatorname{H}(\varphi(X)) + \operatorname{H}(X \mid \varphi(X))$이다. 따라서 $\operatorname{H}(\varphi(X)) \le \operatorname{H}(X)$이고, 등호가 성립하는 것은 정확히 $\operatorname{H}(X \mid \varphi(X)) = 0$일 때, 곧 $\varphi$의 $\operatorname{supp} m_X$로의 제한이 단사일 때이다.
   - (iii) $\operatorname{H}(X \mid Y) = \operatorname{H}(\varphi(X) \mid Y) + \operatorname{H}(X \mid \varphi(X), Y)$이다. 따라서 $\operatorname{H}(\varphi(X) \mid Y) \le \operatorname{H}(X \mid Y)$이다.
5. (한 함수와 묶은 함수) $\operatorname{H}(Y) \le \operatorname{H}(X, Y)$이고, 등호가 성립하는 것은 정확히 $\operatorname{H}(X \mid Y) = 0$일 때이다. 또 $\operatorname{H}(X \mid Y) \le \operatorname{H}(X, Y)$이고, 등호가 성립하는 것은 정확히 $P(Y = c) = 1$인 $c \in T$가 있을 때이다.
:::

:::english
Entropy $\operatorname{H}(X)$, joint and conditional entropy with their abbreviated notations, the functions $X_F$ bundled by indices, $\operatorname{supp} m_X$, and $\varphi(X)$ are as in the linked entries. Sums are sums over a finite set.

$(\Omega, m)$ is a discrete probability space with probability $P$. $S$, $T$, $U$ are sets, and $X : \Omega \to S$, $Y : \Omega \to T$, $Z : \Omega \to U$ are functions with finite sets of values. $n$ is a natural number, $W$ is a set, and for each integer $i$ with $1 \le i \le n$, $X_i : \Omega \to W$ is a function with a finite set of values. For $F \subseteq \{1, \dots, n\}$ and $i \in F$ we write $F_{<i} = \{j \in F : j < i\}$.

1. (Two functions) $\operatorname{H}(X, Y) = \operatorname{H}(Y) + \operatorname{H}(X \mid Y) = \operatorname{H}(X) + \operatorname{H}(Y \mid X)$.
2. (Conditional form) $\operatorname{H}(X, Y \mid Z) = \operatorname{H}(Y \mid Z) + \operatorname{H}(X \mid Y, Z)$.
3. (Several functions) For every $F \subseteq \{1, \dots, n\}$ we have $\operatorname{H}(X_F) = \sum_{i \in F} \operatorname{H}(X_i \mid X_{F_{<i}})$ and $\operatorname{H}(X_F \mid Z) = \sum_{i \in F} \operatorname{H}(X_i \mid X_{F_{<i}}, Z)$. If $F = \emptyset$, both sides are $0$. In particular, for $F = \{1, \dots, n\}$, $\operatorname{H}(X_1, \dots, X_n) = \operatorname{H}(X_1) + \sum_{i=2}^{n} \operatorname{H}(X_i \mid X_{\{1, \dots, i-1\}})$. We also write $\operatorname{H}(X_i \mid X_1, \dots, X_{i-1})$ for $\operatorname{H}(X_i \mid X_{\{1, \dots, i-1\}})$.
4. (Composition with a function) If $S'$ is a set and $\varphi : S \to S'$ is a function, then the following hold.
   - (i) $\operatorname{H}(X, \varphi(X)) = \operatorname{H}(X)$ and $\operatorname{H}(\varphi(X) \mid X) = 0$.
   - (ii) $\operatorname{H}(X) = \operatorname{H}(\varphi(X)) + \operatorname{H}(X \mid \varphi(X))$. Hence $\operatorname{H}(\varphi(X)) \le \operatorname{H}(X)$, with equality exactly when $\operatorname{H}(X \mid \varphi(X)) = 0$, that is, when the restriction of $\varphi$ to $\operatorname{supp} m_X$ is injective.
   - (iii) $\operatorname{H}(X \mid Y) = \operatorname{H}(\varphi(X) \mid Y) + \operatorname{H}(X \mid \varphi(X), Y)$. Hence $\operatorname{H}(\varphi(X) \mid Y) \le \operatorname{H}(X \mid Y)$.
5. (One function and the pair) $\operatorname{H}(Y) \le \operatorname{H}(X, Y)$, with equality exactly when $\operatorname{H}(X \mid Y) = 0$. Also $\operatorname{H}(X \mid Y) \le \operatorname{H}(X, Y)$, with equality exactly when there is $c \in T$ with $P(Y = c) = 1$.
:::

## 직관

$X$와 $Y$를 함께 알아내는 일을 두 번에 나누어 봅시다. 먼저 $Y$를 알아내면 $\operatorname{H}(Y)$만큼의 불확실함이 없어지고, 남은 것은 $Y$를 안 뒤에 $X$에 남은 불확실함 $\operatorname{H}(X \mid Y)$입니다. 어느 쪽을 먼저 알아내든 합은 같습니다. 그래서 $\operatorname{H}(X \mid Y)$와 $\operatorname{H}(Y \mid X)$가 다르더라도 (1)의 두 식은 같은 수입니다.

확률의 곱셈 규칙 $P(X = x, Y = y) = P(Y = y)\,P(X = x \mid Y = y)$에 로그를 씌우면 곱이 합이 됩니다. 연쇄 법칙은 그 등식을 평균한 것입니다. [[grouping-property-of-entropy|엔트로피의 묶음 성질]]에서 점 $(x, y)$를 $y$에 따라 묶어도 같은 식이 나옵니다.

(3)은 함수가 여럿일 때 하나씩 차례로 알아내는 것입니다. $i$번째에서 더해지는 것은 이미 알아낸 앞의 것들이 주어졌을 때의 조건부 엔트로피입니다. 번호의 집합 $F$를 아무 부분집합으로 두어도 같은 식이 되고, 이때 "앞의 것"은 $F$ 안에서 더 작은 번호만을 말합니다.

## 증명

:::idea
두 함수의 경우는 $P(X = x, Y = y)$를 곱으로 적고 $\operatorname{nlog}(st) = t\operatorname{nlog}(s) + s\operatorname{nlog}(t)$를 써서 더한다. 나머지는 모두 이 등식 하나를 여러 번 쓴 것이다.
:::

:::hint
조건부 꼴 (2)는 (1)을 세 번 쓰면 나온다. 어느 세 쌍에 쓰면 $\operatorname{H}(Z)$가 지워지는가?
:::

:::hint
(4)에서는 $x$를 $(x, \varphi(x))$로 보내는 함수가 단사라는 것을 쓴다. $\varphi$ 자신이 단사가 아니어도 이 함수는 단사이다.
:::

:::proof
[[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 번호를 "조건부의 (5)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (5)"처럼 쓴다.

**(1)의 증명.** $x \in X(\Omega)$, $y \in Y(\Omega)$에 대하여 $r(x, y) = P(X = x, Y = y)$로 쓰자. $(X, Y)(\Omega) \subseteq X(\Omega) \times Y(\Omega)$이므로 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 (3)의 (i)과 합의 (7)에 의해
$$
\begin{aligned}
&\operatorname{H}(X, Y) \\
&\quad = \sum_{y \in Y(\Omega)} \sum_{x \in X(\Omega)} \operatorname{nlog}(r(x, y))
\end{aligned}
$$
이다. $P(Y = y) = 0$이면 모든 $r(x, y)$가 $0$이므로 안쪽 합은 $0$이고 $\operatorname{nlog}(P(Y = y))$도 $0$이다.

$y \in \operatorname{supp} m_Y$라 하고 $u = P(Y = y)$, $v_x = P(X = x \mid Y = y)$로 쓰자. $r(x, y) = u v_x$이므로 [[x-log-x-function|함수 −x ln x]]의 (4)에 의해
$$
\begin{aligned}
&\operatorname{nlog}(r(x, y)) \\
&\quad = v_x \operatorname{nlog}(u) + u \operatorname{nlog}(v_x)
\end{aligned}
$$
이다. $X(\Omega)$ 위에서 $v_x$의 합은 $1$이고, 조건부의 (1)의 (i)에 의해 $\operatorname{nlog}(v_x)$의 합은 $\operatorname{H}(X \mid Y = y)$이다. 그러므로 안쪽 합은
$$
\begin{aligned}
&\operatorname{nlog}(P(Y = y)) \\
&\quad + P(Y = y) \operatorname{H}(X \mid Y = y)
\end{aligned}
$$
이다. $Y(\Omega)$ 위에서 더하면 첫째 항들의 합은 $\operatorname{H}(Y)$이고 둘째 항들의 합은 $\operatorname{H}(X \mid Y)$이다. 이것이 첫 등식이다. 조건부의 (8)의 (i)에 의해 $\operatorname{H}(X, Y) = \operatorname{H}(Y, X)$이므로 두 함수를 바꾸면 둘째 등식이 나온다.

**(2)의 증명.** (1)의 첫 등식을 세 쌍 $((X, Y), Z)$, $(Y, Z)$, $(X, (Y, Z))$에 쓰면
$$
\begin{aligned}
&\operatorname{H}((X, Y), Z) \\
&\quad = \operatorname{H}(Z) + \operatorname{H}(X, Y \mid Z), \\
&\operatorname{H}(Y, Z) \\
&\quad = \operatorname{H}(Z) + \operatorname{H}(Y \mid Z), \\
&\operatorname{H}(X, (Y, Z)) \\
&\quad = \operatorname{H}(Y, Z) + \operatorname{H}(X \mid Y, Z)
\end{aligned}
$$
이다. 조건부의 (8)의 (i)에 의해 첫째와 셋째의 왼쪽은 같은 수이다. 둘째를 셋째에 넣고 첫째와 비교하여 $\operatorname{H}(Z)$를 지우면 (2)이다.

**(3)의 증명.** 둘째 식을 $|F|$에 대한 [[mathematical-induction|수학적 귀납법]]으로 증명한다. $F = \emptyset$이면 $X_F$는 상수이므로 조건부의 (4)에 의해 왼쪽은 $0$이고, 오른쪽은 빈 합 $0$이다. $F$가 공집합이 아니라 하자. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $F$의 가장 큰 원소 $k$가 있고, $G = F - \{k\}$로 두면 $G = F_{<k}$이며 $|G| = |F| - 1$이다. $i \in G$이면 $k$는 $i$보다 작지 않으므로 $F_{<i} = G_{<i}$이다. $h \in W^F$를 $(h(k), h|_G)$로 보내는 함수는 단사이고, 이것을 $X_F$와 합성하면 $(X_k, X_G)$이다. 그러므로 조건부의 (5)의 (ii)와 (2)에 의해
$$
\begin{aligned}
&\operatorname{H}(X_F \mid Z) = \operatorname{H}(X_k, X_G \mid Z) \\
&\quad = \operatorname{H}(X_G \mid Z) + \operatorname{H}(X_k \mid X_G, Z)
\end{aligned}
$$
이고, 귀납 가정과 합의 (5)의 (ii)에 의해 둘째 식이 $F$에서도 성립한다.

첫째 식은 $Z$를 상수인 함수로 둔 것이다. $Z$의 값이 $c$ 하나뿐이면 조건부의 (6)에 의해 $\operatorname{H}(X_F \mid Z) = \operatorname{H}(X_F)$이다. 또 $g$를 $(g, c)$로 보내는 함수는 단사이므로 조건부의 (5)의 (ii)에 의해 $\operatorname{H}(X_i \mid X_{F_{<i}}, Z) = \operatorname{H}(X_i \mid X_{F_{<i}})$이다.

$F = \{1, \dots, n\}$이면 $F_{<1} = \emptyset$이고 조건부의 (8)의 (ii)에 의해 $\operatorname{H}(X_1 \mid X_{\emptyset}) = \operatorname{H}(X_1)$이며, $2 \le i \le n$에서 $F_{<i} = \{1, \dots, i-1\}$이다. 합의 (2)의 (i)에 의해 마지막 식이 나온다.

**(4)의 증명.** (i) $x$를 $(x, \varphi(x))$로 보내는 함수는 단사이므로 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 (4)에 의해 $\operatorname{H}(X, \varphi(X)) = \operatorname{H}(X)$이다. 둘째 등식은 조건부의 (4)의 (iii)에서 나온다.

(ii) (i)과 (1)에 의해 $\operatorname{H}(X) = \operatorname{H}(X, \varphi(X)) = \operatorname{H}(\varphi(X)) + \operatorname{H}(X \mid \varphi(X))$이다. 조건부의 (3)에 의해 $\operatorname{H}(X \mid \varphi(X)) \ge 0$이므로 부등식과 첫째 등호 조건이 나온다. 등호가 성립하는 것이 정확히 $\varphi$의 $\operatorname{supp} m_X$로의 제한이 단사일 때라는 것은 [[grouping-property-of-entropy|엔트로피의 묶음 성질]]의 (4)이다.

(iii) $x$를 $(x, \varphi(x))$로 보내는 함수가 단사이므로 조건부의 (5)의 (ii)에 의해 $\operatorname{H}(X \mid Y) = \operatorname{H}(X, \varphi(X) \mid Y)$이다. (2)를 $X$, $\varphi(X)$, $Y$에 쓰면 등식이 나오고, 조건부 엔트로피가 $0$ 이상이므로 부등식이 나온다.

**(5)의 증명.** (1)에 의해 $\operatorname{H}(X, Y) - \operatorname{H}(Y) = \operatorname{H}(X \mid Y) \ge 0$이고 $\operatorname{H}(X, Y) - \operatorname{H}(X \mid Y) = \operatorname{H}(Y) \ge 0$이다. $\operatorname{H}(Y) = 0$인 것은 [[bounds-of-entropy|엔트로피의 범위]]의 (5)의 (i)에 의해 정확히 $P(Y = c) = 1$인 $c$가 있을 때이다.
:::

## 예시와 반례

:::example[세 장을 차례로 뽑기]
$1$, $2$, $3$이 적힌 카드 세 장을 고르게 섞어 차례로 뒤집은 수를 $X_1$, $X_2$, $X_3$이라 합시다. 가능한 순서는 여섯이고 확률이 같으므로 $\operatorname{H}(X_1, X_2, X_3) = \ln 6$입니다. 첫 장은 세 값이 고르므로 $\operatorname{H}(X_1) = \ln 3$입니다. 첫 장을 알면 둘째 장은 남은 두 값이 고르므로 $\operatorname{H}(X_2 \mid X_1) = \ln 2$이고, 앞의 두 장을 알면 셋째 장은 정해지므로 $\operatorname{H}(X_3 \mid X_1, X_2) = 0$입니다. (3)이 말하는 대로 $\ln 3 + \ln 2 + 0 = \ln 6$입니다. 한편 $\operatorname{H}(X_2)$는 $\ln 3$이어서, 조건을 떼고 더하면 $3\ln 3$으로 너무 커집니다.
:::

:::example[제곱하면서 잃는 양]
$X$가 $\{-1, 0, 1\}$ 위의 균등 분포를 따르고 $\varphi(x) = x^2$이라 합시다. $X^2 = 1$이면 $X$는 $1$과 $-1$이 반반이고, $X^2 = 0$이면 $X = 0$입니다. 그래서 $\operatorname{H}(X \mid X^2) = \frac{2}{3}\ln 2$이고, (4)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{H}(X^2) &= \ln 3 - \tfrac{2}{3}\ln 2 \\
&\approx 0.6365
\end{aligned}
$$
입니다. 부호를 잊으면서 잃은 불확실함이 $\frac{2}{3}\ln 2$입니다.
:::

:::counterexample[조건을 떼면 등식이 깨지는 경우]
$X$가 공정한 동전의 결과이고 $Y = X$라 합시다. $\operatorname{H}(X, Y) = \ln 2$인데 $\operatorname{H}(X) + \operatorname{H}(Y) = 2\ln 2$입니다. (1)의 오른쪽에서 $\operatorname{H}(X \mid Y)$를 $\operatorname{H}(X)$로 바꿀 수는 없습니다. 이 예에서 $\operatorname{H}(X \mid Y) = 0$입니다.
:::

## 확인 질문

:::check[$\operatorname{H}(X) = \operatorname{H}(Y)$이면 $\operatorname{H}(X \mid Y) = \operatorname{H}(Y \mid X)$인가?]
그렇습니다. (1)에 의해 $\operatorname{H}(Y) + \operatorname{H}(X \mid Y) = \operatorname{H}(X) + \operatorname{H}(Y \mid X)$이므로, 같은 수를 양변에서 빼면 됩니다. 일반으로는 두 조건부 엔트로피의 차가 $\operatorname{H}(X) - \operatorname{H}(Y)$입니다.
:::

:::check[$F = \{2, 5\}$이면 (3)의 첫 식은 무엇인가?]
$\operatorname{H}(X_F) = \operatorname{H}(X_2) + \operatorname{H}(X_5 \mid X_2)$입니다. $F_{<2} = \emptyset$, $F_{<5} = \{2\}$이기 때문입니다. $X_1$, $X_3$, $X_4$는 $F$에 들지 않으므로 조건에도 나오지 않습니다.
:::
