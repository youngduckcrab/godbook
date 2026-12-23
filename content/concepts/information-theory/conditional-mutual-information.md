---
title: 조건부 상호정보량과 강한 준가법성
title_en: Conditional Mutual Information and Strong Subadditivity
aliases: [조건부 상호정보량, 강한 준가법성, 엔트로피의 부분모듈성, 상호정보량의 연쇄 법칙, conditional mutual information, strong subadditivity, submodularity of entropy, chain rule for mutual information]
kind: theorem
field: information-theory
msc: ["94A17"]
level: undergrad
summary: 셋째 함수의 값이 주어졌을 때의 상호정보량을 조건부 엔트로피로 정의하고, 이것이 조건부 확률공간마다의 상호정보량의 평균임을 보인다. 그래서 0 이상이고, 0 인 것은 셋째 함수의 값마다 앞의 두 함수가 독립일 때뿐이다. 강한 준가법성, 조건을 더 걸면 조건부 엔트로피가 커지지 않는다는 것, 상호정보량의 연쇄 법칙이 여기서 따른다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, discrete-probability-space, conditional-probability, random-variable-and-its-distribution, joint-distribution, independent-random-variables, entropy-of-a-finite-distribution, joint-and-conditional-entropy, chain-rule-for-entropy, mutual-information, conditioning-reduces-entropy]
proof: full
sources:
  - ref: witten-mini-introduction-to-information-theory
    loc: "2.4절 Monotonicity of Relative Entropy, 식 (2.34)–(2.42) (p.9)와 (2.42) 뒤의 문장 (p.10)"
    checked: original
    note: "(3)은 출처의 (2.41)에서 Y 와 Z 의 자리를 바꾼 것이고, 이름 strong subadditivity 도 출처의 것이다. (5)의 부등식은 출처의 (2.42)와 같은 꼴이다. 출처는 이 둘을 상대 엔트로피의 단조성에서 얻는다. 이 항목은 조건부 확률공간마다 상호정보량이 0 이상이라는 것을 평균하여 얻는다. 출처의 2.4절에는 등호 조건이 진술되어 있지 않다."
  - ref: galvin-entropy-and-counting
    loc: "2.7절 Property 2.11 의 둘째 부등식 (p.8); 2.9절 Property 2.14 (p.9), Exercise 2.17 (p.10)"
    checked: original
    note: "Property 2.11 의 둘째 부등식 H(X|Y, Z) ≤ H(X|Y)가 (4)의 (i)이다. 출처는 첫 부등식과 거의 같은 증명이라고 적고 증명을 쓰지 않는다. (4)의 (iii)의 둘째 부등식은 Property 2.14 이고, 출처는 증명을 Exercise 2.17 로 남긴다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy.v:1082 (cond_mutual_info), 1136 (cond_mutual_infoE2), 1155 (cond_mutual_info_ge0), 1164 (chain_rule_mutual_info), 1690 (information_cant_hurt_cond)"
    checked: original
    note: "출처는 조건부 상호정보량을 H(X | Z) − H(X | Y, Z)로 정의한다(1082행). 이 항목의 정의와 같은 수라는 것이 (4)의 (i)의 등식이다. 1136행이 (1)의 평균 꼴, 1155행이 (1)의 부등식, 1164행이 (5)에 해당한다. 1690행은 조건에 거는 자리를 늘려도 조건부 엔트로피가 커지지 않는다는 것으로 (4)의 (iii)의 첫 부등식의 한 경우이다."
  - ref: pfr-lean-entropy
    loc: "PFR/ForMathlib/Entropy/Basic.lean:703 (condMutualInfo), 715 (condMutualInfo_eq_integral_mutualInfo), 922 (condMutualInfo_nonneg), 1036 (condMutualInfo_eq_zero), 1058 (ent_of_cond_indep), 1081 (entropy_submodular), 1096 (condEntropy_comp_ge), 1111 (entropy_triple_add_entropy_le)"
    checked: original
    note: "715행이 (1)의 평균 꼴, 1036행이 (2)의 (i)과 (ii), 1081행이 (4)의 (i), 1096행이 (4)의 (ii), 1111행이 (3)에 해당한다. 1058행은 (3)에서 조건부로 독립이면 등호가 성립한다는 방향이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절의 Lemma 12.9, (12.49)의 셋째 식 (p.119), Exercise 12.10 (p.119); 14절의 Corollary 14.10, (14.38) (p.143)"
    checked: original
    note: "출처는 확률공간의 유한 분할로 적는다. 분할 γ 가 β 를 더 잘게 나눈 것이면 γ 가 주어졌을 때의 조건부 엔트로피가 β 가 주어졌을 때의 것 이하라는 식이고, (4)의 (ii)의 부등식에 해당한다. (14.38)은 밀도행렬의 엔트로피에 대한 강한 준가법성으로 (3)의 부등식과 같은 꼴이고, 출처는 상대 엔트로피의 단조성에서 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
결합 엔트로피와 조건부 엔트로피, 번호로 묶은 함수 $X_F$, $\operatorname{supp} m_Z$는 [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 것이고, $\operatorname{I}(X; Y)$는 [[mutual-information|상호정보량]]의 것이다. 두 함수의 독립은 [[independent-random-variables|독립인 확률변수]]의 것이고, 조건부 확률 질량 함수 $m(\cdot \mid E)$는 [[conditional-probability|조건부 확률]]의 것이다.

$(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다. $S$, $T$, $U$는 집합이고 $X : \Omega \to S$, $Y : \Omega \to T$, $Z : \Omega \to U$는 값 전체의 집합이 유한집합인 함수이다. $z \in \operatorname{supp} m_Z$이면 이산 확률공간 $(\Omega, m(\cdot \mid \{Z = z\}))$ 위에서 구한 $X$와 $Y$의 상호정보량을 $\operatorname{I}(X; Y \mid Z = z)$로 쓴다. $P(Z = z) = 0$이면 이것을 정하지 않는다.

**조건부 상호정보량.** 실수
$$
\begin{aligned}
&\operatorname{I}(X; Y \mid Z) = \operatorname{H}(X \mid Z) \\
&\quad + \operatorname{H}(Y \mid Z) - \operatorname{H}(X, Y \mid Z)
\end{aligned}
$$
를 $Z$가 주어졌을 때 $X$와 $Y$의 **조건부 상호정보량**(conditional mutual information)이라 한다.

다음이 성립한다.

1. (평균) $0 \le \operatorname{I}(X; Y \mid Z)$이고
   $$
   \begin{aligned}
   &\operatorname{I}(X; Y \mid Z) \\
   &= \sum_{z \in \operatorname{supp} m_Z} P(Z = z) \\
   &\qquad\quad \cdot \operatorname{I}(X; Y \mid Z = z)
   \end{aligned}
   $$
   이다. $\operatorname{I}(X; Y \mid Z) = \operatorname{I}(Y; X \mid Z)$이다. $P(Z = c) = 1$인 $c \in U$가 있으면 $\operatorname{I}(X; Y \mid Z) = \operatorname{I}(X; Y)$이다.
2. ($0$이 되는 조건) 다음 셋은 서로 같다.
   - (i) $\operatorname{I}(X; Y \mid Z) = 0$이다.
   - (ii) 모든 $z \in \operatorname{supp} m_Z$에 대하여, $X$와 $Y$는 $(\Omega, m(\cdot \mid \{Z = z\}))$ 위에서 독립이다. 곧 모든 $x \in S$, $y \in T$에서
     $$
     \begin{aligned}
     &P(X = x, Y = y \mid Z = z) \\
     &\quad = P(X = x \mid Z = z) \\
     &\qquad \cdot P(Y = y \mid Z = z)
     \end{aligned}
     $$
     이다.
   - (iii) 모든 $x \in S$, $y \in T$, $z \in U$에서
     $$
     \begin{aligned}
     &P(X = x, Y = y, Z = z) \\
     &\qquad \cdot P(Z = z) \\
     &\quad = P(X = x, Z = z) \\
     &\qquad \cdot P(Y = y, Z = z)
     \end{aligned}
     $$
     이다. $P(X = x, Y = y, Z = z)$는 세 사건 $\{X = x\}$, $\{Y = y\}$, $\{Z = z\}$의 교집합의 확률이다.
3. (강한 준가법성)
   $$
   \begin{aligned}
   &\operatorname{H}(X, Y, Z) + \operatorname{H}(Z) \\
   &\quad \le \operatorname{H}(X, Z) + \operatorname{H}(Y, Z)
   \end{aligned}
   $$
   이고, 오른쪽에서 왼쪽을 뺀 수는 $\operatorname{I}(X; Y \mid Z)$이다. 따라서 등호가 성립하는 것은 정확히 (2)의 조건이 성립할 때이다.
4. (조건을 더 걸기)
   - (i) $\operatorname{H}(X \mid Y, Z) \le \operatorname{H}(X \mid Z)$이고, $\operatorname{H}(X \mid Z) - \operatorname{H}(X \mid Y, Z) = \operatorname{I}(X; Y \mid Z)$이다. 등호가 성립하는 것은 정확히 (2)의 조건이 성립할 때이다.
   - (ii) $T'$이 집합이고 $\psi : T \to T'$이 함수이면 $\operatorname{H}(X \mid Y) \le \operatorname{H}(X \mid \psi(Y))$이고, 등호가 성립하는 것은 정확히 $\operatorname{I}(X; Y \mid \psi(Y)) = 0$일 때이다.
   - (iii) $n$이 자연수, $W$가 집합이고 $1 \le i \le n$인 정수 $i$마다 $X_i : \Omega \to W$가 값 전체의 집합이 유한집합인 함수라 하자. $G \subseteq F \subseteq \{1, \dots, n\}$이면 $\operatorname{H}(X \mid X_F) \le \operatorname{H}(X \mid X_G)$이다. 또 모든 $F \subseteq \{1, \dots, n\}$에서 $\operatorname{H}(X_F \mid Z) \le \sum_{i \in F} \operatorname{H}(X_i \mid Z)$이다.
5. (상호정보량의 연쇄 법칙)
   $$
   \begin{aligned}
   &\operatorname{I}(X; Y, Z) \\
   &\quad = \operatorname{I}(X; Z) + \operatorname{I}(X; Y \mid Z) \\
   &\quad = \operatorname{I}(X; Y) + \operatorname{I}(X; Z \mid Y)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{I}(X; Z) \le \operatorname{I}(X; Y, Z)$이고, 등호가 성립하는 것은 정확히 (2)의 조건이 성립할 때이다.
:::

:::english
Joint and conditional entropy, the functions $X_F$ bundled by indices, $\operatorname{supp} m_Z$, $\operatorname{I}(X; Y)$, the independence of two functions, and the conditional probability mass function $m(\cdot \mid E)$ are as in the linked entries.

$(\Omega, m)$ is a discrete probability space with probability $P$; $S$, $T$, $U$ are sets, and $X : \Omega \to S$, $Y : \Omega \to T$, $Z : \Omega \to U$ are functions with finite sets of values. For $z \in \operatorname{supp} m_Z$ we write $\operatorname{I}(X; Y \mid Z = z)$ for the mutual information of $X$ and $Y$ computed on the discrete probability space $(\Omega, m(\cdot \mid \{Z = z\}))$. If $P(Z = z) = 0$, it is not defined.

**Conditional mutual information.** The real number $\operatorname{I}(X; Y \mid Z) = \operatorname{H}(X \mid Z) + \operatorname{H}(Y \mid Z) - \operatorname{H}(X, Y \mid Z)$ is the **conditional mutual information** of $X$ and $Y$ given $Z$.

The following hold.

1. (Average) $0 \le \operatorname{I}(X; Y \mid Z)$ and $\operatorname{I}(X; Y \mid Z) = \sum_{z \in \operatorname{supp} m_Z} P(Z = z) \operatorname{I}(X; Y \mid Z = z)$. We have $\operatorname{I}(X; Y \mid Z) = \operatorname{I}(Y; X \mid Z)$. If there is $c \in U$ with $P(Z = c) = 1$, then $\operatorname{I}(X; Y \mid Z) = \operatorname{I}(X; Y)$.
2. (When it is $0$) The following three are equivalent.
   - (i) $\operatorname{I}(X; Y \mid Z) = 0$.
   - (ii) For every $z \in \operatorname{supp} m_Z$, $X$ and $Y$ are independent on $(\Omega, m(\cdot \mid \{Z = z\}))$; that is, $P(X = x, Y = y \mid Z = z) = P(X = x \mid Z = z)\,P(Y = y \mid Z = z)$ for all $x \in S$, $y \in T$.
   - (iii) $P(X = x, Y = y, Z = z)\,P(Z = z) = P(X = x, Z = z)\,P(Y = y, Z = z)$ for all $x \in S$, $y \in T$, $z \in U$. Here $P(X = x, Y = y, Z = z)$ is the probability of the intersection of the three events $\{X = x\}$, $\{Y = y\}$, $\{Z = z\}$.
3. (Strong subadditivity) $\operatorname{H}(X, Y, Z) + \operatorname{H}(Z) \le \operatorname{H}(X, Z) + \operatorname{H}(Y, Z)$, and the right side minus the left side is $\operatorname{I}(X; Y \mid Z)$. Hence equality holds exactly when the condition of (2) holds.
4. (Further conditioning)
   - (i) $\operatorname{H}(X \mid Y, Z) \le \operatorname{H}(X \mid Z)$, and $\operatorname{H}(X \mid Z) - \operatorname{H}(X \mid Y, Z) = \operatorname{I}(X; Y \mid Z)$. Equality holds exactly when the condition of (2) holds.
   - (ii) If $T'$ is a set and $\psi : T \to T'$ is a function, then $\operatorname{H}(X \mid Y) \le \operatorname{H}(X \mid \psi(Y))$, with equality exactly when $\operatorname{I}(X; Y \mid \psi(Y)) = 0$.
   - (iii) Let $n$ be a natural number, $W$ a set, and for each integer $i$ with $1 \le i \le n$ let $X_i : \Omega \to W$ be a function with a finite set of values. If $G \subseteq F \subseteq \{1, \dots, n\}$, then $\operatorname{H}(X \mid X_F) \le \operatorname{H}(X \mid X_G)$. Also $\operatorname{H}(X_F \mid Z) \le \sum_{i \in F} \operatorname{H}(X_i \mid Z)$ for every $F \subseteq \{1, \dots, n\}$.
5. (Chain rule for mutual information) $\operatorname{I}(X; Y, Z) = \operatorname{I}(X; Z) + \operatorname{I}(X; Y \mid Z) = \operatorname{I}(X; Y) + \operatorname{I}(X; Z \mid Y)$. Hence $\operatorname{I}(X; Z) \le \operatorname{I}(X; Y, Z)$, with equality exactly when the condition of (2) holds.
:::

## 직관

$Z$의 값을 이미 알고 있는 사람이 $Y$를 새로 들었을 때 $X$에 대해 더 얻는 정보가 $\operatorname{I}(X; Y \mid Z)$입니다. $Z = z$를 아는 사람에게는 확률공간이 $(\Omega, m(\cdot \mid \{Z = z\}))$로 바뀌어 있고, 그 공간에서 보통의 상호정보량을 구해 $z$에 대하여 평균하면 됩니다. 공간마다 $0$ 이상이므로 평균도 $0$ 이상입니다.

강한 준가법성은 같은 말을 엔트로피만으로 적은 것입니다. 두 묶음 $(X, Z)$와 $(Y, Z)$를 합친 것이 $(X, Y, Z)$이고 겹친 것이 $Z$입니다. 두 묶음의 엔트로피의 합은 합친 것과 겹친 것의 엔트로피의 합 이상입니다. $Z$가 상수이면 [[conditioning-reduces-entropy|조건을 걸면 엔트로피는 커지지 않는다]]의 (2), 곧 두 함수의 준가법성이 됩니다.

$Z$를 알면 $X$와 $Y$의 관계가 약해질 것 같지만, 조건부 상호정보량은 상호정보량보다 클 수도 작을 수도 있습니다. 아래의 두 반례가 두 방향을 보입니다. 반면에 (4)의 엔트로피에는 그런 일이 없습니다. 조건을 하나 더 걸 때 조건부 엔트로피는 커지지 않습니다.

## 증명

:::idea
정의의 세 조건부 엔트로피를 $z$마다의 엔트로피의 평균으로 펴면, 괄호 안에 상호정보량의 정의가 그대로 나온다. 나머지는 연쇄 법칙으로 조건부 엔트로피를 결합 엔트로피로 바꾸는 계산이다.
:::

:::hint
(4)의 (ii)에서는 $Y$가 주어졌다는 것과 $(Y, \psi(Y))$가 주어졌다는 것이 같은 말임을 쓴다.
:::

:::proof
[[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 번호를 "조건부의 (5)"처럼, [[chain-rule-for-entropy|엔트로피의 연쇄 법칙]]의 번호를 "연쇄의 (2)"처럼 쓴다.

**(1)의 증명.** 조건부 엔트로피의 정의에 의해 세 조건부 엔트로피는 모두 $\operatorname{supp} m_Z$ 위의 합이다. 이것을 한 합으로 모으면 $z$의 항은 $P(Z = z)$에
$$
\begin{aligned}
&\operatorname{H}(X \mid Z = z) + \operatorname{H}(Y \mid Z = z) \\
&\quad - \operatorname{H}((X, Y) \mid \{Z = z\})
\end{aligned}
$$
를 곱한 것이다. 이 세 수는 이산 확률공간 $(\Omega, m(\cdot \mid \{Z = z\}))$ 위의 엔트로피이므로 위의 식은 $\operatorname{I}(X; Y \mid Z = z)$이다. [[mutual-information|상호정보량]]의 (2)에 의해 이것은 $0$ 이상이므로 합도 $0$ 이상이다. 대칭은 조건부의 (8)의 (i)에서 나온다. $P(Z = c) = 1$이면 조건부의 (6)에 의해 세 조건부 엔트로피가 조건을 뗀 엔트로피와 같다.

**(2)의 증명.** (i)과 (ii). (1)의 합에서 항은 모두 $0$ 이상이고 $P(Z = z) > 0$이다. 각 항은 합 이하이므로, 합이 $0$인 것은 정확히 모든 $z \in \operatorname{supp} m_Z$에서 $\operatorname{I}(X; Y \mid Z = z) = 0$일 때이다. 상호정보량의 (2)를 $(\Omega, m(\cdot \mid \{Z = z\}))$에 쓰면 이것이 (ii)이다.

(ii)와 (iii). $z \in \operatorname{supp} m_Z$이면 (ii)의 등식의 양변에 $P(Z = z)^2 > 0$을 곱한 것이 (iii)의 등식이다. $P(Z = z) = 0$이면 (iii)의 양변은 $0$이다.

**(4)의 (i)의 증명.** 연쇄의 (2)에 의해 $\operatorname{H}(X, Y \mid Z) = \operatorname{H}(Y \mid Z) + \operatorname{H}(X \mid Y, Z)$이다. 정의에 넣으면 $\operatorname{I}(X; Y \mid Z) = \operatorname{H}(X \mid Z) - \operatorname{H}(X \mid Y, Z)$이다. (1)과 (2)에 의해 부등식과 등호 조건이 나온다.

**(3)의 증명.** 연쇄의 (1)에 의해 $\operatorname{H}(X \mid Z) = \operatorname{H}(X, Z) - \operatorname{H}(Z)$이고 $\operatorname{H}(X \mid Y, Z) = \operatorname{H}(X, Y, Z) - \operatorname{H}(Y, Z)$이다. (4)의 (i)의 등식에 넣으면
$$
\begin{aligned}
&\operatorname{I}(X; Y \mid Z) = \operatorname{H}(X, Z) + \operatorname{H}(Y, Z) \\
&\quad - \operatorname{H}(Z) - \operatorname{H}(X, Y, Z)
\end{aligned}
$$
이고, (1)과 (2)를 쓴다.

**(4)의 (ii), (iii)의 증명.** (ii) $y$를 $(y, \psi(y))$로 보내는 함수는 단사이므로 조건부의 (5)의 (ii)에 의해 $\operatorname{H}(X \mid Y, \psi(Y)) = \operatorname{H}(X \mid Y)$이다. $Z = \psi(Y)$로 두고 (i)을 쓴다.

(iii) $h \in W^F$를 $h|_G$로 보내는 함수를 $\psi$라 하면 $\psi(X_F) = X_G$이므로 첫 부등식은 (ii)이다. 연쇄의 (3)에 의해 $\operatorname{H}(X_F \mid Z)$는 $i \in F$에 대한 $\operatorname{H}(X_i \mid X_{F_{<i}}, Z)$의 합이고, (i)에 의해 각 항은 $\operatorname{H}(X_i \mid Z)$ 이하이다.

**(5)의 증명.** 상호정보량의 (3)과 (4)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{I}(X; Y, Z) - \operatorname{I}(X; Z) \\
&\quad = \operatorname{H}(X \mid Z) - \operatorname{H}(X \mid Y, Z) \\
&\quad = \operatorname{I}(X; Y \mid Z)
\end{aligned}
$$
이다. $Y$와 $Z$를 바꾸고, 상호정보량의 (5)의 (ii)에 의해 $\operatorname{I}(X; Z, Y) = \operatorname{I}(X; Y, Z)$임을 쓰면 둘째 등식이 나온다. 부등식과 등호 조건은 (1)과 (2)이다.
:::

## 예시와 반례

:::example[독립인 세 동전]
$C_1$, $C_2$, $C_3$이 공정한 동전 세 개의 서로 독립인 결과이고 $X = (C_1, C_3)$, $Y = (C_2, C_3)$, $Z = C_3$이라 합시다. $C_3$을 알고 나면 $X$에 남은 것은 $C_1$, $Y$에 남은 것은 $C_2$이고 둘은 독립이므로 $\operatorname{I}(X; Y \mid Z) = 0$입니다. (3)의 두 변은 $3\ln 2 + \ln 2$와 $2\ln 2 + 2\ln 2$로 같습니다. 반면 $\operatorname{I}(X; Y) = 2\ln 2 + 2\ln 2 - 3\ln 2 = \ln 2$이고, 이것은 함께 가진 $C_3$의 엔트로피입니다.
:::

:::counterexample[조건을 걸어 상호정보량이 커지는 경우]
$X$, $Y$가 독립이고 각각 $0$, $1$을 반반으로 가지며, $Z$는 $X + Y$가 짝수이면 $0$, 홀수이면 $1$이라 합시다. $X$와 $Y$는 독립이므로 $\operatorname{I}(X; Y) = 0$입니다. 그런데 $Z$를 알면 $X$가 $Y$로 정해집니다. $Z = z$가 주어지면 $X$는 여전히 반반이므로 $\operatorname{H}(X \mid Z) = \ln 2$이고 $\operatorname{H}(X \mid Y, Z) = 0$이어서
$$
\operatorname{I}(X; Y \mid Z) = \ln 2
$$
입니다. 독립인 두 함수도 셋째 함수의 값을 알고 나면 독립이 아닐 수 있습니다.
:::

:::counterexample[조건을 걸어 상호정보량이 작아지는 경우]
$X = Y = Z$가 공정한 동전의 결과이면 $\operatorname{I}(X; Y) = \ln 2$입니다. $Z$를 이미 알면 $Y$를 들어도 새로 알 것이 없으므로 $\operatorname{I}(X; Y \mid Z) = 0$입니다.
:::

## 확인 질문

:::check[$Y = Z$이면 $\operatorname{I}(X; Y \mid Z)$는 얼마인가?]
$0$입니다. $z$를 $(z, z)$로 보내는 함수는 단사이므로 $\operatorname{H}(X \mid Z, Z) = \operatorname{H}(X \mid Z)$이고, (4)의 (i)의 등식에서 차가 $0$입니다. 이미 들은 소식을 다시 들은 것입니다.
:::

:::check[(5)의 두 식을 비교하면, $\operatorname{I}(X; Z \mid Y) = 0$일 때 $\operatorname{I}(X; Z)$와 $\operatorname{I}(X; Y)$ 가운데 어느 쪽이 큰가?]
$\operatorname{I}(X; Z) \le \operatorname{I}(X; Y)$입니다. $\operatorname{I}(X; Z) + \operatorname{I}(X; Y \mid Z) = \operatorname{I}(X; Y) + 0$이고 왼쪽의 둘째 항이 $0$ 이상이기 때문입니다. $Y$를 안 뒤에 $Z$가 $X$에 대해 더 말해 줄 것이 없다면, $Z$ 혼자 말해 주는 양은 $Y$가 말해 주는 양을 넘지 못합니다.
:::
