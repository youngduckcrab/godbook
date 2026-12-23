---
title: 상호정보량
title_en: Mutual Information
aliases: [상호 정보량, 상호정보, 상호 정보, mutual information, transinformation]
kind: theorem
field: information-theory
msc: ["94A17"]
level: undergrad
summary: 두 함수의 엔트로피의 합에서 결합 엔트로피를 뺀 수를 상호정보량으로 정의한다. 이것이 결합분포와 주변분포의 곱 사이의 상대 엔트로피와 같고, 그래서 0 이상이며 두 함수가 독립일 때만 0 이라는 것을 증명한다. 조건부 엔트로피로 쓴 꼴, 위 끝, 값의 이름을 바꾸어도 같다는 것도 다룬다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, finite-set, real-number-arithmetic, order-properties-of-reals, natural-logarithm, laws-of-logarithm, sum-over-a-finite-set, discrete-probability-space, conditional-probability, random-variable-and-its-distribution, joint-distribution, independent-random-variables, covariance-and-correlation, entropy-of-a-finite-distribution, bounds-of-entropy, binary-entropy-function, joint-and-conditional-entropy, chain-rule-for-entropy, relative-entropy]
proof: full
sources:
  - ref: witten-mini-introduction-to-information-theory
    loc: "2.2절 Conditional Entropy, 식 (2.16) (p.5); 2.3절 Relative Entropy, 식 (2.22)–(2.26) (p.7)"
    checked: original
    note: "정의는 (2.16)이다. (1)과 (2)의 증명은 출처가 결합분포와 주변분포의 곱의 상대 엔트로피를 계산하는 (2.25)와 그 뒤 문장을 따른다. 출처는 결합분포가 주변분포의 곱으로 지배된다는 것을 따로 말하지 않으며, 이 항목은 (1)에 진술로 적었다. 출처는 (2)의 등호를 두 변수가 'uncorrelated' 인 경우라 적는데, 뜻은 두 분포가 같다는 것, 곧 독립이다. 반례 '상관없지만 상호정보량이 양수인 경우'는 이 낱말의 두 뜻을 가른다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy.v:869 (mutual_info), 889 (mutual_infoEcentropy1), 919 (mutual_infoEcentropy2), 923 (mutual_infoEjoint_entropy), 931 (mutual_info_ge0), 934 (mutual_info0P), 970 (mutual_info_sym), 975 (mutual_info_self)"
    checked: original
    note: "출처는 결합분포와 주변분포의 곱의 상대 엔트로피를 정의로 삼고(869행), 엔트로피로 쓴 꼴을 정리로 얻는다(923행). 이 항목은 엔트로피로 쓴 꼴을 정의로 삼는다. 975행은 (4)의 I(X; X) = H(X)이다."
  - ref: pfr-lean-entropy
    loc: "PFR/ForMathlib/Entropy/Basic.lean:679 (mutualInfo), 693 (IdentDistrib.mutualInfo_eq), 726 (mutualInfo_nonneg), 745 (mutualInfo_eq_zero), 764 (mutualInfo_const), 821 (mutualInfo_comm), 825 (mutualInfo_eq_entropy_sub_condEntropy), 833 (mutualInfo_eq_entropy_sub_condEntropy')"
    checked: original
    note: "출처의 정의(679행)는 이 항목의 정의와 같은 꼴이다. (2)는 726행과 745행, (3)은 821행, 825행, 833행, (5)의 (i)은 693행에 해당한다. 764행은 첫째 확인 질문과 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
엔트로피는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 결합 엔트로피와 조건부 엔트로피, $\operatorname{supp} m_X$는 [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 것이다. "지배된다"와 $\operatorname{D}(p \,\|\, q)$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이고, 독립은 [[independent-random-variables|독립인 확률변수]]의 두 함수의 독립이다.

$(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다. $S$, $T$는 집합이고 $X : \Omega \to S$, $Y : \Omega \to T$는 값 전체의 집합이 유한집합인 함수이다.

**상호정보량.** 실수
$$
\begin{aligned}
&\operatorname{I}(X; Y) \\
&\quad = \operatorname{H}(X) + \operatorname{H}(Y) - \operatorname{H}(X, Y)
\end{aligned}
$$
를 $X$와 $Y$의 **상호정보량**(mutual information)이라 한다. $Z$도 값 전체의 집합이 유한집합인 $\Omega$ 위의 함수이면 $\operatorname{I}(X; (Y, Z))$를 $\operatorname{I}(X; Y, Z)$로 쓴다.

다음이 성립한다. (1)과 (6)에서 $S_0$, $T_0$는 유한집합이고 $X(\Omega) \subseteq S_0 \subseteq S$, $Y(\Omega) \subseteq T_0 \subseteq T$이다.

1. (상대 엔트로피로 쓴 꼴) $(x, y) \in S_0 \times T_0$에서의 값이 각각
   $$
   \begin{aligned}
   &r(x, y) = P(X = x, Y = y), \\
   &s(x, y) = P(X = x)\,P(Y = y)
   \end{aligned}
   $$
   인 함수 $r$, $s$는 $\operatorname{PM}(S_0 \times T_0)$의 원소이다. $r$는 늘 $s$로 지배되고 $\operatorname{I}(X; Y) = \operatorname{D}(r \,\|\, s)$이다.
2. (음이 아니다) $0 \le \operatorname{I}(X; Y)$이고, $\operatorname{I}(X; Y) = 0$인 것은 정확히 $X$와 $Y$가 독립일 때이다.
3. (조건부 엔트로피로 쓴 꼴과 대칭) $\operatorname{I}(X; Y) = \operatorname{I}(Y; X)$이고
   $$
   \begin{aligned}
   \operatorname{I}(X; Y) &= \operatorname{H}(X) - \operatorname{H}(X \mid Y) \\
   &= \operatorname{H}(Y) - \operatorname{H}(Y \mid X)
   \end{aligned}
   $$
   이다.
4. (위 끝) $\operatorname{I}(X; Y) \le \operatorname{H}(X)$이고, 등호가 성립하는 것은 정확히 $\operatorname{H}(X \mid Y) = 0$일 때이다. $\operatorname{I}(X; Y) \le \operatorname{H}(Y)$이고, 등호가 성립하는 것은 정확히 $\operatorname{H}(Y \mid X) = 0$일 때이다. 특히 $\operatorname{I}(X; X) = \operatorname{H}(X)$이다.
5. (결합분포로만 정해진다)
   - (i) $(\Omega', m')$이 이산 확률공간이고 $X' : \Omega' \to S$, $Y' : \Omega' \to T$가 값 전체의 집합이 유한집합인 함수이며 $(X, Y)$와 $(X', Y')$이 같은 분포를 가지면 $\operatorname{I}(X; Y) = \operatorname{I}(X'; Y')$이다.
   - (ii) $S'$, $T'$이 집합이고 $\varphi : S \to S'$, $\psi : T \to T'$이 함수이며 $\varphi$의 $X(\Omega)$로의 제한과 $\psi$의 $Y(\Omega)$로의 제한이 단사이면 $\operatorname{I}(\varphi(X); \psi(Y)) = \operatorname{I}(X; Y)$이다.
6. (행마다의 상대 엔트로피) $x \in \operatorname{supp} m_X$마다 $y \in T_0$에서의 값이 $P(Y = y \mid X = x)$인 함수를 $\nu_x$라 하고, $y \in T_0$에서의 값이 $P(Y = y)$인 함수를 $\nu$라 하자. $\nu_x$와 $\nu$는 $\operatorname{PM}(T_0)$의 원소이고 $\nu_x$는 $\nu$로 지배되며
   $$
   \begin{aligned}
   &\operatorname{I}(X; Y) \\
   &= \sum_{x \in \operatorname{supp} m_X} P(X = x) \operatorname{D}(\nu_x \,\|\, \nu)
   \end{aligned}
   $$
   이다.
:::

:::english
Entropy, joint and conditional entropy, $\operatorname{supp} m_X$, "dominated", and $\operatorname{D}(p \,\|\, q)$ are as in the linked entries, and independence is the independence of two functions from the entry on independent random variables.

$(\Omega, m)$ is a discrete probability space with probability $P$; $S$, $T$ are sets, and $X : \Omega \to S$, $Y : \Omega \to T$ are functions with finite sets of values.

**Mutual information.** The real number $\operatorname{I}(X; Y) = \operatorname{H}(X) + \operatorname{H}(Y) - \operatorname{H}(X, Y)$ is the **mutual information** of $X$ and $Y$. If $Z$ is also a function on $\Omega$ with a finite set of values, we write $\operatorname{I}(X; Y, Z)$ for $\operatorname{I}(X; (Y, Z))$.

The following hold. In (1) and (6), $S_0$, $T_0$ are finite sets with $X(\Omega) \subseteq S_0 \subseteq S$ and $Y(\Omega) \subseteq T_0 \subseteq T$.

1. (As a relative entropy) The functions $r$, $s$ with values $r(x, y) = P(X = x, Y = y)$ and $s(x, y) = P(X = x)\,P(Y = y)$ at $(x, y) \in S_0 \times T_0$ are elements of $\operatorname{PM}(S_0 \times T_0)$. $r$ is always dominated by $s$, and $\operatorname{I}(X; Y) = \operatorname{D}(r \,\|\, s)$.
2. (Nonnegativity) $0 \le \operatorname{I}(X; Y)$, and $\operatorname{I}(X; Y) = 0$ exactly when $X$ and $Y$ are independent.
3. (In terms of conditional entropy, and symmetry) $\operatorname{I}(X; Y) = \operatorname{I}(Y; X)$ and $\operatorname{I}(X; Y) = \operatorname{H}(X) - \operatorname{H}(X \mid Y) = \operatorname{H}(Y) - \operatorname{H}(Y \mid X)$.
4. (Upper bounds) $\operatorname{I}(X; Y) \le \operatorname{H}(X)$, with equality exactly when $\operatorname{H}(X \mid Y) = 0$. $\operatorname{I}(X; Y) \le \operatorname{H}(Y)$, with equality exactly when $\operatorname{H}(Y \mid X) = 0$. In particular $\operatorname{I}(X; X) = \operatorname{H}(X)$.
5. (Only the joint distribution matters)
   - (i) If $(\Omega', m')$ is a discrete probability space, $X' : \Omega' \to S$ and $Y' : \Omega' \to T$ are functions with finite sets of values, and $(X, Y)$ and $(X', Y')$ have the same distribution, then $\operatorname{I}(X; Y) = \operatorname{I}(X'; Y')$.
   - (ii) If $S'$, $T'$ are sets and $\varphi : S \to S'$, $\psi : T \to T'$ are functions whose restrictions to $X(\Omega)$ and $Y(\Omega)$ are injective, then $\operatorname{I}(\varphi(X); \psi(Y)) = \operatorname{I}(X; Y)$.
6. (Relative entropy row by row) For $x \in \operatorname{supp} m_X$ let $\nu_x$ be the function with value $P(Y = y \mid X = x)$ at $y \in T_0$, and let $\nu$ be the function with value $P(Y = y)$ at $y \in T_0$. Then $\nu_x$ and $\nu$ are elements of $\operatorname{PM}(T_0)$, $\nu_x$ is dominated by $\nu$, and $\operatorname{I}(X; Y) = \sum_{x \in \operatorname{supp} m_X} P(X = x) \operatorname{D}(\nu_x \,\|\, \nu)$.
:::

## 직관

$X$에 대해 처음에 갖는 불확실함은 $\operatorname{H}(X)$이고, $Y$를 들은 뒤에 평균해서 남는 것은 $\operatorname{H}(X \mid Y)$입니다. 그 차가 $Y$에서 얻은 $X$에 대한 정보이고, (3)에 의해 이것이 상호정보량입니다. 정의가 $X$와 $Y$에 대하여 대칭이므로, $Y$가 $X$에 대해 말해 주는 만큼 $X$도 $Y$에 대해 말해 줍니다.

(1)은 같은 수를 달리 읽습니다. 두 함수의 주변분포는 그대로 두고 서로 아무 관계가 없다고 믿으면 결합확률은 $P(X = x)\,P(Y = y)$일 것입니다. 실제 결합분포가 이 믿음에서 얼마나 떨어져 있는지를 상대 엔트로피로 잰 것이 상호정보량입니다. 독립이면 믿음이 맞으므로 $0$입니다.

상대 엔트로피를 쓰려면 지배 조건을 확인해야 하지만 여기서는 할 일이 없습니다. $P(X = x)\,P(Y = y) = 0$이면 둘 가운데 하나가 $0$이고, 그러면 두 사건이 함께 일어날 확률도 $0$이기 때문입니다.

## 증명

:::idea
$\ln\bigl(r/(P(X = x)\,P(Y = y))\bigr)$를 세 로그로 나누어 결합분포로 평균하면 세 엔트로피가 나온다. 그러면 음이 아니라는 것과 등호 조건은 깁스 부등식이 준다.
:::

:::hint
$r(x, y) \ln P(X = x)$를 $y$에 대하여 먼저 더하면 무엇이 되는가?
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (5)"처럼, [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 번호를 "엔트로피의 (3)"처럼, [[joint-distribution|결합분포와 주변분포]]의 번호를 "결합분포의 (1)"처럼, [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 번호를 "조건부의 (5)"처럼 쓴다. $P(X = x)$를 $p(x)$, $P(Y = y)$를 $\nu(y)$로 줄여 쓴다.

**(1)의 증명.** $r$, $s$의 값은 $0$ 이상이다. $X(\Omega) \subseteq S_0$, $Y(\Omega) \subseteq T_0$이므로 $S_0$ 위에서 $p$의 합과 $T_0$ 위에서 $\nu$의 합은 $1$이고, 결합분포의 (1), (3)에 의해 $r$의 합도 $1$이다(그 밖의 점에서 값은 $0$이다). 합의 (8)에 의해 $s$의 합은 $1$이다. $s(x, y) = 0$이면 $p(x) = 0$이거나 $\nu(y) = 0$이다. $r(x, y)$는 두 수 모두의 이하이므로 $r(x, y) = 0$이다. 곧 $r$는 $s$로 지배된다.

$D_0 = \operatorname{supp} r$라 하자. $(x, y) \in D_0$이면 $p(x) > 0$, $\nu(y) > 0$이고 [[laws-of-logarithm|로그의 성질]]의 (1), (2)에 의해
$$
\begin{aligned}
&r(x, y) \ln \frac{r(x, y)}{s(x, y)} = r(x, y) \ln r(x, y) \\
&\quad - r(x, y) \ln p(x) - r(x, y) \ln \nu(y)
\end{aligned}
$$
이다. $D_0$ 위에서 첫째 항의 합은 엔트로피의 (1)의 (iii)과 (3)의 (i)에 의해 $-\operatorname{H}(X, Y)$이다. 둘째 항을 보자. $p(x) > 0$인 $x$를 정하고 $T_0$ 위에서 $r(x, y)$를 더하면 결합분포의 (2)의 (i)에 의해 $p(x)$이다. $r(x, y) = 0$인 점은 더해도 값이 바뀌지 않으므로
$$
\begin{aligned}
&\sum_{(x, y) \in D_0} r(x, y) \ln p(x) \\
&= \sum_{x \in \operatorname{supp} m_X} p(x) \ln p(x) = -\operatorname{H}(X)
\end{aligned}
$$
이다. 같은 까닭으로 $\sum_{(x, y) \in D_0} r(x, y) \ln \nu(y) = -\operatorname{H}(Y)$이다. 모으면 $\operatorname{D}(r \,\|\, s) = -\operatorname{H}(X, Y) + \operatorname{H}(X) + \operatorname{H}(Y)$이다.

**(2)의 증명.** $S_0 = X(\Omega)$, $T_0 = Y(\Omega)$로 두고 (1)과 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)를 쓰면 $\operatorname{I}(X; Y) \ge 0$이고, $0$인 것은 정확히 $r = s$일 때이다. [[independent-random-variables|독립인 확률변수]]의 (1)의 (i)에 의해 $r = s$는 $X$와 $Y$가 독립이라는 것과 같다.

**(3)의 증명.** 조건부의 (8)의 (i)에 의해 $\operatorname{H}(X, Y) = \operatorname{H}(Y, X)$이므로 대칭이다. [[chain-rule-for-entropy|엔트로피의 연쇄 법칙]]의 (1)의 두 식을 정의에 넣으면 나머지 두 등식이 나온다.

**(4)의 증명.** (3)에 의해 $\operatorname{H}(X) - \operatorname{I}(X; Y) = \operatorname{H}(X \mid Y)$이고 이 수는 $0$ 이상이다. $\operatorname{H}(Y)$에 대해서도 같다. 조건부의 (4)의 (iii)에서 $\varphi$를 항등함수로 두면 $\operatorname{H}(X \mid X) = 0$이므로 $\operatorname{I}(X; X) = \operatorname{H}(X)$이다.

**(5)의 증명.** (i) 결합분포의 (2)의 (iii)에 의해 $X$와 $X'$, $Y$와 $Y'$도 같은 분포를 갖는다. 엔트로피의 (3)의 (ii)에 의해 정의의 세 엔트로피가 각각 같다. (ii) 엔트로피의 (4)와 조건부의 (5)의 (ii)에 의해 세 엔트로피가 각각 같다.

**(6)의 증명.** $x \in \operatorname{supp} m_X$라 하자. $\nu_x$의 값은 $0$ 이상이고 $T_0$ 위의 합은 $P(Y \in T_0 \mid X = x) = 1$이다. $r(x, y) = p(x)\,\nu_x(y)$이므로 $\nu(y) = 0$이면 $\nu_x(y) = 0$이다. $\nu_x(y) > 0$인 것은 정확히 $r(x, y) > 0$일 때이고, 이때 $r(x, y)/s(x, y) = \nu_x(y)/\nu(y)$이다. $p(x) = 0$인 $x$에서는 모든 $r(x, y)$가 $0$이므로, (1)과 합의 (7)에 의해
$$
\begin{aligned}
&\operatorname{I}(X; Y) = \sum_{x \in \operatorname{supp} m_X} p(x) \\
&\qquad \cdot \sum_{y \in \operatorname{supp} \nu_x} \nu_x(y) \ln \frac{\nu_x(y)}{\nu(y)}
\end{aligned}
$$
이고, 안쪽 합은 $\operatorname{D}(\nu_x \,\|\, \nu)$이다.
:::

## 예시와 반례

:::example[주사위의 홀짝과 크기]
공정한 주사위를 던져 $X$는 눈이 홀수인지 짝수인지, $Y$는 눈이 $3$ 이하인지 $4$ 이상인지라 합시다. $3$ 이하인 눈 $1$, $2$, $3$ 가운데 홀수는 둘이고, $4$, $5$, $6$ 가운데 홀수는 하나입니다. 그래서 $Y$의 두 값 모두에서 $X$의 조건부 엔트로피는 [[binary-entropy-function|이진 엔트로피 함수]]의 값 $\operatorname{h}(1/3)$이고
$$
\begin{aligned}
\operatorname{I}(X; Y) &= \ln 2 - \operatorname{h}(1/3) \\
&= \tfrac{5}{3}\ln 2 - \ln 3 \approx 0.0566
\end{aligned}
$$
입니다. 크기를 들으면 홀짝을 조금은 짐작할 수 있습니다.
:::

:::example[두 동전의 합이 말해 주는 것]
$X_1$, $X_2$가 독립이고 각각 $0$, $1$을 반반으로 가지며 $Y = X_1 + X_2$라 합시다. $Y$가 $0$이나 $2$이면 $X_1$이 정해지고, $Y = 1$이면 $X_1$은 다시 반반입니다. $P(Y = 1) = 1/2$이므로 $\operatorname{H}(X_1 \mid Y) = \frac{1}{2}\ln 2$이고 $\operatorname{I}(X_1; Y) = \frac{1}{2}\ln 2$입니다.
:::

:::counterexample[상관없지만 상호정보량이 양수인 경우]
$X$가 $\{-1, 0, 1\}$ 위의 균등 분포를 따르고 $Y = X^2$이라 합시다. $\mathbb{E}(X) = 0$이고 $\mathbb{E}(XY) = \mathbb{E}(X^3) = 0$이므로 [[covariance-and-correlation|공분산]]은 $0$입니다. 그러나 $X$를 알면 $Y$를 알기 때문에 (4)에 의해
$$
\begin{aligned}
\operatorname{I}(X; Y) &= \operatorname{H}(Y) = \operatorname{h}(1/3) \\
&\approx 0.6365
\end{aligned}
$$
입니다. 공분산이 $0$이라는 것만으로는 독립을 알 수 없지만, 상호정보량이 $0$이면 독립입니다.
:::

## 확인 질문

:::check[$Y$가 상수이면 $\operatorname{I}(X; Y)$는 얼마인가?]
$0$입니다. $\operatorname{H}(Y) = 0$이므로 (2)와 (4)에 의해 $0 \le \operatorname{I}(X; Y) \le 0$입니다. 늘 같은 말만 하는 사람에게서는 배울 것이 없습니다.
:::

:::check[$\operatorname{I}(X; Y) = \operatorname{H}(X) = \operatorname{H}(Y)$이면 $X$와 $Y$는 어떤 관계인가?]
(4)에 의해 $\operatorname{H}(X \mid Y) = \operatorname{H}(Y \mid X) = 0$입니다. 따라서 확률이 $1$인 사건 위에서 $X$는 $Y$의 함수이고 $Y$는 $X$의 함수입니다. 두 값은 이름만 다른 셈입니다.
:::
