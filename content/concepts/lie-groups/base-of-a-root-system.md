---
title: 근계의 밑
title_en: Base of a Root System
aliases: [단순근, 양근, 음근, 근계의 단순근의 집합, 더 쪼갤 수 없는 양근, 정칙인 벡터, base of a root system, simple root, simple roots, positive root, negative root, set of simple roots, polarization of a root system, indecomposable positive root]
kind: definition
field: lie-groups
msc: ["17B22"]
level: undergrad
summary: "근계의 밑은 일차독립인 근의 집합으로서, 모든 근이 그 원소의 정수 계수 일차결합이고 계수가 모두 0 이상이거나 모두 0 이하인 것이다. 어느 근과도 직교하지 않는 벡터를 하나 잡으면 밑이 하나 나오고, 모든 밑은 이렇게 얻는다. 밑의 원소의 개수는 근계의 계수와 같고, 서로 다른 단순근의 내적은 0 이하이다."
requires: [root-system, two-roots-in-a-root-system, inner-product-space, orthonormal-basis-exists, riesz-representation-theorem, linear-independence, basis, dimension, linear-map-determined-by-basis, polynomial-function, roots-of-polynomial-function, coefficients-of-polynomial-function, generalized-pigeonhole-principle, subset-of-finite-set, maximum-of-finite-set]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "21.4절 Positive and simple roots, 첫 문단, Example 21.12, Definition 21.13, Lemma 21.14–21.15, Theorem 21.16, Lemma 21.17 의 진술 p.107, Lemma 21.17 의 증명과 Example 21.18, Corollary 21.19 p.108; 21.5절 Dual root system p.109; 23.1절 Cartan matrices and Dynkin diagrams, Definition 23.1 앞의 문단 p.114"
    checked: original
    note: "출처는 쌍대공간의 원소 t 로 양근을 정하고, 다른 두 양근의 합이 아닌 양근을 단순근이라 한다. 이 항목은 t 를 내적으로 E 의 벡터로 바꾸어 쓰고, t 가 나오지 않는 두 조건으로 밑을 정의하고 (2)와 (3)에서 두 정의가 같음을 보인다. Lemma 21.17 은 (6), Lemma 21.15 는 (4)의 (iii), Theorem 21.16 은 (4)의 (i)이고, Lemma 21.14 와 Corollary 21.19 는 (2)에 들어 있다. 증명의 길은 같다. 출처는 어느 근과도 직교하지 않는 t 가 있다는 것을 따로 증명하지 않는다. (8)은 21.5절에 증명 없이 적혀 있다. 23.1절의 문단은 직교하는 두 근계의 합집합의 단순근을 적는다. 예 '정육각형 모양의 근계의 밑' 은 Example 21.12 와 Example 21.18 의 1 에서 n = 3 인 경우이고, 예 '길이가 다른 단순근' 은 Example 21.18 의 3 에서 n = 2 인 경우이다."
  - ref: geck-construction-of-semisimple-lie-algebras
    loc: "2절 Root systems and root strings, 첫 문단과 둘째 문단 p.2"
    checked: original
    note: "단순근의 집합이 기저이고 모든 근의 계수가 0 이상인 정수이거나 0 이하인 정수라는 것을, 다른 책을 가리키며 증명 없이 적는다. 이 항목의 정의의 두 조건과 같다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "2.1절 Weights and weight spaces, Example 2.1.10 의 끝부분 p.51; 2.2절 Lie algebras of Cartan–Killing type, Definition 2.2.1 p.53"
    checked: original
    note: "출처는 리 대수의 근에 대하여 밑의 두 조건을 정의에 넣는다. 일차독립이라는 것과 (CK2)의 계수의 부호에 관한 것이다. 이 항목은 근계에서 그런 집합이 있다는 것을 (2)에서 증명한다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 7. Complex Semisimple Lie Algebras, Definition 6.29 와 그 뒤의 문단 p.116, Theorem 6.31 의 3 p.117"
    checked: original
    note: "Definition 6.29 의 simple system 은 이 항목의 밑과 같은 두 조건으로 정한다. sl(3; C) 의 단순근 둘과 양근 셋을 적으며, 예 '정육각형 모양의 근계의 밑' 과 같은 대상이다. 밑이 있다는 것은 Theorem 6.31 의 3 에 증명 없이 적혀 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근계, 근, 계수, $\operatorname{span} X$, 쌍대근 $\alpha^\vee$와 쌍대 근계 $\Phi^\vee$, 근계의 동형사상은 [[root-system|근계]]의 것이다. $E$는 유한차원 실내적공간이고, $\Phi$는 $E$ 안의 근계이며, $\ell = \dim E$는 $\Phi$의 계수이다. $E$의 유한 부분집합이 [[linear-independence|일차독립]]이라는 것은 그 원소를 서로 다르게 늘어놓은 열이 일차독립이라는 것이고, 기저라는 말도 같은 뜻으로 쓴다. 이것은 늘어놓는 순서와 관계없다.

**밑.** $\Phi$의 부분집합 $\Delta = \{\alpha_1, \dots, \alpha_r\}$($r \ge 0$이고 $\alpha_i$는 서로 다르다)가 $\Phi$의 **밑**(base)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (i) $\Delta$는 일차독립이다.
- (ii) 모든 $\beta \in \Phi$는 정수 $k_1, \dots, k_r$로 $\beta = k_1\alpha_1 + \cdots + k_r\alpha_r$로 쓸 수 있고, 이 정수들은 모두 $0$ 이상이거나 모두 $0$ 이하이다.

(i)에 의해 (ii)의 정수는 $\beta$마다 하나로 정해진다. 이것을 $\beta$의 **계수**(coefficient)라 한다. $\Phi$의 계수 $\ell$과는 다른 말이다. $\Delta$의 원소를 **단순근**(simple root)이라 하고, 계수가 모두 $0$ 이상인 근을 $\Delta$에 관한 **양근**(positive root), 모두 $0$ 이하인 근을 **음근**(negative root)이라 한다. 양근 전체를 $\Phi^+$, 음근 전체를 $\Phi^-$로 쓰고, $\Delta$를 밝혀야 하면 $\Phi^+_\Delta$로 쓴다. 벡터공간의 기저와 구별하기 위해 "밑"이라 부른다.

**벡터가 정하는 양근.** $t \in E$가 모든 $\alpha \in \Phi$에서 $\langle t, \alpha \rangle \ne 0$이면 $t$를 $\Phi$-**정칙**이라 한다. 이때
$$
\Phi^+(t) = \{\alpha \in \Phi : \langle t, \alpha \rangle > 0\}
$$
이라 하고, $\alpha = \beta + \gamma$인 $\beta, \gamma \in \Phi^+(t)$가 없는 $\alpha \in \Phi^+(t)$ 전체의 집합을 $\Delta(t)$로 쓴다.

다음이 성립한다.

1. (피하는 벡터) $F$가 $E$의 유한 부분집합이고 $0_E \notin F$이면, 모든 $v \in F$에서 $\langle t, v \rangle \ne 0$인 $t \in E$가 있다. 특히 $\Phi$-정칙인 벡터가 있다.
2. (밑의 존재) $t$가 $\Phi$-정칙이면 $\Delta(t)$는 $\Phi$의 밑이고, $\Delta(t)$에 관한 양근 전체는 $\Phi^+(t)$이다. 따라서 모든 근계에 밑이 있다.
3. (모든 밑의 모양) $\Delta$가 $\Phi$의 밑이라 하자.
   - (i) 모든 $\alpha \in \Delta$에서 $\langle t, \alpha \rangle > 0$인 $t \in E$가 있다. 그런 $t$는 모두 $\Phi$-정칙이고 $\Phi^+ = \Phi^+(t)$, $\Delta = \Delta(t)$이다.
   - (ii) $\Delta$는 두 양근의 합이 아닌 양근 전체의 집합이다.
   - (iii) $\Delta'$도 $\Phi$의 밑이고 $\Delta' \subseteq \Phi^+_\Delta$이면 $\Delta' = \Delta$이다. 특히 양근 전체의 집합이 같은 두 밑은 같다.
4. (밑의 성질) $\Delta$가 $\Phi$의 밑이라 하자.
   - (i) $\Delta$는 $E$의 [[basis|기저]]이고 원소를 $\ell$개 갖는다.
   - (ii) $\Phi = \Phi^+ \cup \Phi^-$, $\Phi^+ \cap \Phi^- = \emptyset$, $\Phi^- = -\Phi^+$이고 $\Delta \subseteq \Phi^+$이다.
   - (iii) $\alpha, \beta \in \Delta$이고 $\alpha \ne \beta$이면 $\alpha - \beta \notin \Phi$이고 $\langle \alpha, \beta \rangle \le 0$이다.
   - (iv) $\beta, \gamma \in \Phi^+$이고 $\beta + \gamma \in \Phi$이면 $\beta + \gamma \in \Phi^+$이다.
   - (v) $-\Delta$도 $\Phi$의 밑이고, $-\Delta$에 관한 양근 전체는 $\Phi^-$이다.
5. (동형사상) $\varphi$가 $\Phi$에서 근계 $\Phi'$으로의 동형사상이고 $\Delta$가 $\Phi$의 밑이면, $\varphi(\Delta)$는 $\Phi'$의 밑이고 $\varphi(\Phi^+_\Delta) = \Phi'^+_{\varphi(\Delta)}$이다. $E$의 내적을 양수배로 바꾸어도 $\Phi$의 밑은 그대로이다.
6. (둔각인 벡터) $v_1, \dots, v_r$이 $E$의 벡터의 열이고, $i \ne j$이면 $\langle v_i, v_j \rangle \le 0$이며, 모든 $i$에서 $\langle t, v_i \rangle > 0$인 $t \in E$가 있다고 하자. 그러면 $v_1, \dots, v_r$은 일차독립이다.
7. (단순근의 일부) $\Delta$가 $\Phi$의 밑이고 $\Delta' \subseteq \Delta$이며 $D = \operatorname{span} \Delta'$이라 하자. 그러면 $\Phi \cap D$는 $D$ 안의 근계이고 $\Delta'$은 그 밑이며, $\Delta'$에 관한 양근 전체는 $\Phi^+ \cap D$이다. $\beta \in \Phi$에 대하여 $\beta \in D$인 것은 정확히 $\Delta - \Delta'$의 단순근의 계수가 모두 $0$일 때이다.
8. (쌍대 근계의 밑) $\Delta$가 $\Phi$의 밑이면 $\Delta^\vee = \{\alpha^\vee : \alpha \in \Delta\}$는 $\Phi^\vee$의 밑이고, $\Delta^\vee$에 관한 양근 전체는 $\{\beta^\vee : \beta \in \Phi^+\}$이다.
:::

:::english
Let $\Phi$ be a root system in a finite-dimensional real inner product space $E$ and $\ell=\dim E$. A subset $\Delta=\{\alpha_1,\dots,\alpha_r\}$ of $\Phi$ ($r\ge0$, the $\alpha_i$ distinct) is a **base** of $\Phi$ if (i) $\Delta$ is linearly independent, and (ii) every $\beta\in\Phi$ can be written $\beta=k_1\alpha_1+\dots+k_r\alpha_r$ with integers $k_i$ that are all $\ge0$ or all $\le0$. The integers $k_i$, unique by (i), are the **coefficients** of $\beta$. Elements of $\Delta$ are **simple roots**; roots with all coefficients $\ge0$ are **positive roots** (the set $\Phi^+$ or $\Phi^+_\Delta$), those with all coefficients $\le0$ are **negative roots** ($\Phi^-$).

A vector $t\in E$ is **$\Phi$-regular** if $\langle t,\alpha\rangle\neq0$ for all $\alpha\in\Phi$. Then $\Phi^+(t)=\{\alpha\in\Phi:\langle t,\alpha\rangle>0\}$, and $\Delta(t)$ is the set of $\alpha\in\Phi^+(t)$ that are not of the form $\beta+\gamma$ with $\beta,\gamma\in\Phi^+(t)$.

1. If $F\subseteq E$ is finite and $0\notin F$, some $t\in E$ satisfies $\langle t,v\rangle\neq0$ for all $v\in F$. In particular $\Phi$-regular vectors exist.
2. If $t$ is $\Phi$-regular, $\Delta(t)$ is a base of $\Phi$ whose set of positive roots is $\Phi^+(t)$. So every root system has a base.
3. Let $\Delta$ be a base. (i) There is $t\in E$ with $\langle t,\alpha\rangle>0$ for all $\alpha\in\Delta$; every such $t$ is $\Phi$-regular, $\Phi^+=\Phi^+(t)$ and $\Delta=\Delta(t)$. (ii) $\Delta$ is the set of positive roots that are not sums of two positive roots. (iii) If $\Delta'$ is a base with $\Delta'\subseteq\Phi^+_\Delta$, then $\Delta'=\Delta$; in particular two bases with the same positive roots are equal.
4. Let $\Delta$ be a base. (i) $\Delta$ is a basis of $E$ and has $\ell$ elements. (ii) $\Phi$ is the disjoint union of $\Phi^+$ and $\Phi^-$, $\Phi^-=-\Phi^+$ and $\Delta\subseteq\Phi^+$. (iii) If $\alpha\ne\beta$ are in $\Delta$, then $\alpha-\beta\notin\Phi$ and $\langle\alpha,\beta\rangle\le0$. (iv) If $\beta,\gamma\in\Phi^+$ and $\beta+\gamma\in\Phi$, then $\beta+\gamma\in\Phi^+$. (v) $-\Delta$ is a base with set of positive roots $\Phi^-$.
5. An isomorphism $\varphi$ from $\Phi$ to $\Phi'$ carries a base $\Delta$ to a base $\varphi(\Delta)$, and $\varphi(\Phi^+_\Delta)=\Phi'^+_{\varphi(\Delta)}$. Multiplying the inner product by a positive number does not change the bases.
6. If $v_1,\dots,v_r\in E$ satisfy $\langle v_i,v_j\rangle\le0$ for $i\neq j$ and some $t\in E$ has $\langle t,v_i\rangle>0$ for all $i$, then $v_1,\dots,v_r$ are linearly independent.
7. Let $\Delta$ be a base, $\Delta'\subseteq\Delta$ and $D=\operatorname{span}\Delta'$. Then $\Phi\cap D$ is a root system in $D$ with base $\Delta'$ and set of positive roots $\Phi^+\cap D$. A root $\beta$ lies in $D$ exactly when its coefficients at the simple roots in $\Delta-\Delta'$ are all $0$.
8. If $\Delta$ is a base of $\Phi$, then $\Delta^\vee=\{\alpha^\vee:\alpha\in\Delta\}$ is a base of $\Phi^\vee$ with set of positive roots $\{\beta^\vee:\beta\in\Phi^+\}$.
:::

## 직관

근은 언제나 $\alpha$와 $-\alpha$로 짝을 지어 나옵니다. 둘 가운데 하나만 적어 두고 싶을 때, 공간을 반으로 가르는 방법을 하나 정하면 됩니다. 어느 근과도 수직이 아닌 벡터 $t$를 골라 $t$ 쪽을 보는 근을 양근이라 부르는 것입니다.

양근 가운데 다른 두 양근의 합으로 쪼개지는 것은 적어 두지 않아도 됩니다. 쪼개지지 않는 것만 남기면 그것이 단순근입니다. 소수로 자연수를 모두 만드는 것과 닮았는데, 여기서는 훨씬 좋은 일이 하나 더 있습니다. 단순근끼리는 관계가 없습니다. 곧 일차독립입니다. 그래서 근마다 단순근을 몇 번씩 더한 것인지가 하나로 정해지고, 근계의 모든 것을 단순근 $\ell$개로 말할 수 있습니다.

일차독립인 까닭은 그림으로 볼 수 있습니다. 서로 다른 두 단순근은 예각을 이루지 않습니다. 예각이면 차가 근이고, 그러면 둘 중 하나가 쪼개지기 때문입니다. 한쪽 반공간 안에 있으면서 서로 예각을 이루지 않는 벡터들은 넓게 벌어져 있어서, 하나를 나머지로 만들 수 없습니다.

밑은 하나로 정해지지 않습니다. $t$를 움직여 어떤 근과 수직이 되는 순간을 지나면 그 근의 부호가 바뀌고 밑도 바뀝니다.

## 증명

:::idea
먼저 (6)을 보입니다. 일차 관계를 양의 계수끼리 갈라 두면, 한 벡터를 두 가지로 쓴 것이 되고 그 길이의 제곱이 $0$ 이하가 됩니다. (2)는 근이 유한 개이므로 쪼개는 일이 끝난다는 것과 (6)입니다. (3)은 단순근에서 양수인 $t$를 만들어 (2)와 맞춰 보는 것입니다.
:::

:::hint
(1)에서 정규직교 기저 $b_1, \dots, b_\ell$에 대해 $b_1 + s b_2 + \cdots + s^{\ell - 1} b_\ell$이라는 벡터를 생각해 보세요. $v$와의 내적은 $s$의 어떤 함수일까요?
:::

:::hint
(6)에서 $c_1v_1 + \cdots + c_rv_r = 0_E$라 하고, 계수가 양수인 항만 모은 합을 $x$라 하세요. 나머지를 옮기면 $x$를 다르게 쓸 수 있습니다. 두 표현의 내적을 셈해 보세요.
:::

:::hint
(3)에서 $\Delta$가 $E$의 기저이므로, 단순근마다 값이 $1$인 선형사상이 있습니다. 그것을 내적으로 나타내 보세요.
:::

:::proof
**(6)** 실수 $c_1, \dots, c_r$이 $c_1v_1 + \cdots + c_rv_r = 0_E$를 만족한다고 하자. $P$를 $c_i > 0$인 번호 $i$ 전체, $Q$를 $c_i < 0$인 번호 $i$ 전체의 집합이라 하고, $i \in P$에 대한 $c_iv_i$의 합을 $x$, $j \in Q$에 대한 $(-c_j)v_j$의 합을 $y$라 하자(빈 합은 $0_E$이다). $x - y = 0_E$이므로 $x = y$이다. 그런데 $\langle x, x \rangle = \langle x, y \rangle$는 $i \in P$, $j \in Q$에 대한 $c_i(-c_j)\langle v_i, v_j \rangle$를 모두 더한 것이다. $i \ne j$이므로 각 항은 $0$ 이하이고, $\langle x, x \rangle \le 0$이다. 따라서 $x = y = 0_E$이다. $0 = \langle t, x \rangle$는 $i \in P$에 대한 양수 $c_i\langle t, v_i \rangle$의 합이므로 $P = \emptyset$이다. 같은 까닭으로 $Q = \emptyset$이다. 곧 모든 $c_i$가 $0$이다.

**(1)** $\ell = 0$이면 $E = \{0_E\}$이므로 $F = \emptyset$이고 $t = 0_E$가 조건을 만족한다. $\ell \ge 1$이라 하고 [[orthonormal-basis-exists|정규직교 기저]] $b_1, \dots, b_\ell$을 잡는다. 실수 $s$에 대하여
$$
t_s = b_1 + s\,b_2 + \cdots + s^{\ell - 1} b_\ell
$$
로 두자. $v \in F$이면 $s$에서의 값이 $\langle t_s, v \rangle$인 함수 $f_v$는 $k$차 항의 계수가 $\langle b_{k+1}, v \rangle$인 [[polynomial-function|다항함수]]이고 $\mathcal{P}_{\ell - 1}$에 속한다. $v \ne 0_E$이므로 [[inner-product-space|내적과 내적공간]]의 (5)에 의해 이 계수 가운데 $0$이 아닌 것이 있고, [[coefficients-of-polynomial-function|다항함수의 계수]]의 (2)에 의해 $f_v$는 영함수가 아니다. [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (1)에 의해 서로 다른 $f_v$의 근은 $\ell - 1$개 이하이다.

$M = |F|(\ell - 1) + 1$이라 하자. $1$부터 $M$까지의 어떤 정수 $s$에서 모든 $v \in F$에 대하여 $f_v(s) \ne 0$임을 보인다. 그렇지 않다면 $F \ne \emptyset$이고, $F$의 원소를 늘어놓고 각 $s$에 $f_v(s) = 0$인 첫 $v$를 대응시키는 함수 $\{1, \dots, M\} \to F$가 있다. $M > (\ell - 1)|F|$이므로 [[generalized-pigeonhole-principle|일반화된 비둘기집 원리]]의 (1)에 의해 같은 $v$에 대응하는 $s$가 $\ell$개 이상 있다. 이것은 $f_v$의 근이 $\ell - 1$개 이하라는 것에 어긋난다. 따라서 그런 $s$가 있고 $t = t_s$가 조건을 만족한다. $F = \Phi$로 두면 $\Phi$-정칙인 벡터를 얻는다.

**(2)** 먼저 $\Phi^+(t)$의 모든 원소가 $\Delta(t)$의 원소의 $0$ 이상인 정수 계수 일차결합임을 보인다. 그렇지 않은 $\Phi^+(t)$의 원소가 있으면 그 전체는 공집합이 아닌 유한집합이므로, 그 가운데 $\langle t, \beta \rangle$가 가장 작은 $\beta$가 있다([[maximum-of-finite-set|유한집합의 최솟값]]). $\beta \notin \Delta(t)$이므로 $\beta = \gamma + \delta$인 $\gamma, \delta \in \Phi^+(t)$가 있다. $\langle t, \gamma \rangle$와 $\langle t, \delta \rangle$는 양수이고 합이 $\langle t, \beta \rangle$이므로 둘 다 $\langle t, \beta \rangle$보다 작다. 따라서 $\gamma$와 $\delta$는 $0$ 이상인 정수 계수 일차결합이고 $\beta$도 그렇다. 이것은 모순이다.

다음으로 $\alpha, \beta \in \Delta(t)$이고 $\alpha \ne \beta$이면 $\langle \alpha, \beta \rangle \le 0$임을 보인다. $\langle t, \alpha \rangle$와 $\langle t, \beta \rangle$가 모두 양수이므로 $\beta \ne -\alpha$이다. $\langle \alpha, \beta \rangle > 0$이면 [[two-roots-in-a-root-system|근계의 두 근]]의 (3)에 의해 $\gamma = \alpha - \beta$와 $-\gamma$는 근이고, $t$가 $\Phi$-정칙이므로 둘 가운데 하나는 $\Phi^+(t)$에 속한다. $\gamma \in \Phi^+(t)$이면 $\alpha = \beta + \gamma$이고, $-\gamma \in \Phi^+(t)$이면 $\beta = \alpha + (-\gamma)$이므로 $\alpha$나 $\beta$가 $\Delta(t)$에 속한다는 것에 어긋난다.

(6)에 의해 $\Delta(t)$는 일차독립이다. $\beta \in \Phi$이고 $\beta \notin \Phi^+(t)$이면 $\langle t, -\beta \rangle > 0$이므로 $-\beta \in \Phi^+(t)$이고, $\beta$는 $0$ 이하인 정수 계수 일차결합이다. 따라서 $\Delta(t)$는 밑이다. $\Phi^+(t)$의 원소는 양근이다. 거꾸로 $\beta$가 $\Delta(t)$에 관한 양근이면 $\beta \ne 0_E$이므로 양수인 계수가 있고, $\Delta(t)$의 원소와 $t$의 내적은 모두 양수이므로 $\langle t, \beta \rangle > 0$이다.

**(3)과 (4)** $\Delta = \{\alpha_1, \dots, \alpha_r\}$이 밑이라 하자. $\operatorname{span} \Delta$는 $\Phi$를 포함하므로 $E$이고, $\Delta$는 일차독립이므로 $E$의 기저이다. 따라서 [[dimension|차원]]의 정의에 의해 $r = \ell$이고 (4)의 (i)이 성립한다.

(4)의 (ii)를 보자. $\Phi = \Phi^+ \cup \Phi^-$는 밑의 정의이다. 두 집합에 모두 속하는 근은 계수가 모두 $0$이어서 $0_E$인데 $0_E \notin \Phi$이므로 $\Phi^+ \cap \Phi^- = \emptyset$이다. $\Phi = -\Phi$이고 $-\beta$의 계수는 $\beta$의 계수의 부호를 바꾼 것이므로 $\Phi^- = -\Phi^+$이다. $\alpha_i$의 계수는 하나가 $1$이고 나머지가 $0$이므로 $\alpha_i \in \Phi^+$이다.

(3)의 (i). [[linear-map-determined-by-basis|기저가 정하는 선형사상]]의 (2)에 의해 모든 $i$에서 $f(\alpha_i) = 1$인 선형사상 $f : E \to \mathbb{R}$가 있고, [[riesz-representation-theorem|리스 표현 정리]]의 (1)에 의해 모든 $x \in E$에서 $f(x) = \langle x, t \rangle$인 $t \in E$가 있다. 이 $t$는 모든 $i$에서 $\langle t, \alpha_i \rangle = 1 > 0$이다.

이제 $t$가 모든 $i$에서 $\langle t, \alpha_i \rangle > 0$인 임의의 벡터라 하자. $\beta \in \Phi^+$이면 계수가 모두 $0$ 이상이고 양수인 것이 있으므로 $\langle t, \beta \rangle > 0$이고, $\beta \in \Phi^-$이면 $\langle t, \beta \rangle < 0$이다. 따라서 $t$는 $\Phi$-정칙이고 $\Phi^+(t) = \Phi^+$이다. $\alpha_i = \beta + \gamma$이고 $\beta, \gamma \in \Phi^+$라 하면, $\beta$와 $\gamma$의 계수의 합은 각각 $1$ 이상이므로 $\beta + \gamma$의 계수의 합은 $2$ 이상이다. 그러나 $\alpha_i$의 계수의 합은 $1$이므로 이것은 불가능하다. 따라서 $\Delta \subseteq \Delta(t)$이다. (2)에 의해 $\Delta(t)$도 밑이므로 두 집합은 모두 원소를 $\ell$개 갖고, [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $\Delta = \Delta(t)$이다.

(3)의 (ii)는 $\Delta = \Delta(t)$이고 $\Phi^+ = \Phi^+(t)$라는 것이다.

(3)의 (iii). $\Delta' \subseteq \Phi^+_\Delta$이면 $\Delta'$에 관한 양근은 $\Phi^+_\Delta$의 원소의 $0$ 이상인 정수 계수 일차결합이므로 $\Delta$에 관한 계수가 모두 $0$ 이상이다. 곧 $\Phi^+_{\Delta'} \subseteq \Phi^+_\Delta$이다. $\beta \in \Phi^+_\Delta$가 $\Phi^+_{\Delta'}$에 속하지 않으면 $-\beta \in \Phi^+_{\Delta'} \subseteq \Phi^+_\Delta$가 되어 (4)의 (ii)에 어긋난다. 따라서 $\Phi^+_{\Delta'} = \Phi^+_\Delta$이고, (ii)에 의해 $\Delta' = \Delta$이다.

(4)의 (iii). $\alpha - \beta$의 계수에는 $1$과 $-1$이 모두 있으므로 $\alpha - \beta \notin \Phi$이다. $\alpha$와 $\beta$는 일차독립이므로 $\beta \ne -\alpha$이고, 근계의 두 근의 (3)에 의해 $\langle \alpha, \beta \rangle \le 0$이다. (iv)는 $\beta + \gamma$의 계수가 $0$ 이상인 수의 합이라는 데서 나온다. (v) $-\Delta$는 일차독립이고, $-\Delta$에 관한 $\beta$의 계수는 $\Delta$에 관한 계수의 부호를 바꾼 것이다.

**(5)** $\varphi$는 벡터공간의 동형사상이므로 $\varphi(\Delta)$는 일차독립이다. $\varphi(\Phi) = \Phi'$이고 $\varphi$가 선형이므로, $\Phi'$의 근 $\varphi(\beta)$의 $\varphi(\Delta)$에 관한 계수는 $\beta$의 $\Delta$에 관한 계수와 같다. 밑의 정의에는 내적이 나오지 않으므로 내적을 양수배로 바꾸어도 밑은 그대로이다.

**(7)** $\Delta$가 $E$의 기저이므로, $x \in E$가 $D$에 속하는 것은 정확히 $\Delta - \Delta'$의 원소의 좌표가 모두 $0$일 때이다. 이것이 마지막 문장이다. $\Delta' \subseteq \Phi \cap D$이므로 $\operatorname{span}(\Phi \cap D) = D$이고, 근계의 (5)에 의해 $\Phi \cap D$는 $D$ 안의 근계이다. $\Delta'$은 일차독립이고, $\beta \in \Phi \cap D$의 $\Delta'$에 관한 계수는 $\Delta$에 관한 계수에서 $0$인 것을 뺀 것이므로 $\Delta'$은 밑이고 양근 전체는 $\Phi^+ \cap D$이다.

**(8)** (3)의 (i)의 $t$를 잡는다. $\beta \in \Phi$에서 $\beta^\vee$는 $\beta$의 양수배이므로 $\langle t, \beta^\vee \rangle$와 $\langle t, \beta \rangle$는 부호가 같다. 따라서 $t$는 $\Phi^\vee$-정칙이고 $(\Phi^\vee)^+(t) = \{\beta^\vee : \beta \in \Phi^+\}$이다. $\alpha_i^\vee = \beta^\vee + \gamma^\vee$이고 $\beta, \gamma \in \Phi^+$라 하자. $\alpha_i$는 $\beta$와 $\gamma$의 양수 계수 일차결합이고 $\beta$, $\gamma$의 계수는 $0$ 이상이므로, $\alpha_i$ 말고 다른 단순근의 계수는 $\beta$에서도 $\gamma$에서도 $0$이다. 곧 $\beta, \gamma \in \mathbb{R}\alpha_i$이고, 둘 다 양근이므로 $\beta = \gamma = \alpha_i$이다. 그러면 $\alpha_i^\vee = 2\alpha_i^\vee$가 되어 모순이다. 따라서 $\Delta^\vee \subseteq \Delta(t)$이다. 여기서 $\Delta(t)$는 $\Phi^\vee$에 대해 정한 것이다. $\alpha$를 $\alpha^\vee$로 보내는 함수는 단사이므로 $\Delta^\vee$는 원소를 $\ell$개 갖고, (2)와 (4)의 (i)에 의해 $\Delta(t)$도 그렇다. 그러므로 $\Delta^\vee = \Delta(t)$이고, (2)에 의해 주장이 성립한다.
:::

## 예시와 반례

:::example[정육각형 모양의 근계의 밑]
$E = \{x \in \mathbb{R}^3 : x_1 + x_2 + x_3 = 0\}$ 안의 근계 $\{e_i - e_j : i \ne j\}$에서 $t = (1, 0, -1)$로 둡시다. 내적의 값은
$$
\begin{aligned}
\langle t, e_1 - e_2 \rangle &= 1, \\
\langle t, e_2 - e_3 \rangle &= 1, \\
\langle t, e_1 - e_3 \rangle &= 2
\end{aligned}
$$
이므로 양근은 이 세 개입니다. $e_1 - e_3 = (e_1 - e_2) + (e_2 - e_3)$은 쪼개지고, 나머지 둘은 쪼개지지 않습니다. 따라서 밑은 $\{e_1 - e_2, e_2 - e_3\}$이고, 두 단순근의 내적은 $-1$입니다.
:::

:::example[길이가 다른 단순근]
$\mathbb{R}^2$의 근계 $\{\pm e_1, \pm e_2, \pm e_1 \pm e_2\}$에서 $\Delta = \{e_1 - e_2, e_2\}$는 밑입니다. $\alpha = e_1 - e_2$, $\beta = e_2$로 두면 양근은
$$
\begin{aligned}
&\alpha, \quad \beta, \\
&\alpha + \beta = e_1, \\
&\alpha + 2\beta = e_1 + e_2
\end{aligned}
$$
입니다. 쌍대 근계의 밑은 (8)에 의해 $\{e_1 - e_2, 2e_2\}$입니다.
:::

:::counterexample[근으로 이루어진 기저이지만 밑이 아닌 것]
같은 근계에서 $\{e_1, e_2\}$는 $\mathbb{R}^2$의 기저이고 모든 근은 이것의 정수 계수 일차결합입니다. 그러나 $e_1 - e_2$의 계수는 $1$과 $-1$이므로 밑의 조건 (ii)를 어깁니다. $\{e_1 - e_2, e_1 + e_2\}$는 다른 까닭으로 밑이 아닙니다. $e_1$의 계수가 $\tfrac{1}{2}$, $\tfrac{1}{2}$이어서 정수가 아닙니다.
:::

:::counterexample[근과 수직인 벡터로 가를 때]
$t$가 $\Phi$-정칙이 아니면 (2)의 방법이 통하지 않습니다. 정육각형 모양의 근계에서 $t = (1, 1, -2)$로 두면 $\langle t, e_1 - e_2 \rangle = 0$입니다. $\langle t, \alpha \rangle > 0$인 근은 $e_1 - e_3$과 $e_2 - e_3$뿐이고 둘 다 쪼개지지 않습니다. 하지만 $e_1 - e_2 = (e_1 - e_3) - (e_2 - e_3)$의 계수는 부호가 섞여 있으므로 이 둘은 밑이 아닙니다.
:::

## 확인 질문

:::check[계수가 1 인 근계에는 밑이 몇 개 있을까요? 계수가 0 이면 어떨까요?]
계수가 $1$이면 $\Phi = \{\alpha, -\alpha\}$이고 밑은 원소를 하나 가지므로 $\{\alpha\}$와 $\{-\alpha\}$ 두 개입니다. 계수가 $0$이면 $\Phi = \emptyset$이고 $\emptyset$이 하나뿐인 밑입니다. 빈 집합은 일차독립이고, 조건 (ii)는 살펴볼 근이 없습니다.
:::

:::check[단순근 셋 α, β, γ 에서 두 개씩의 내적이 모두 0 일 수 있을까요?]
있습니다. $\mathbb{R}^3$의 근계 $\{\pm e_1, \pm e_2, \pm e_3\}$에서 $\{e_1, e_2, e_3\}$은 밑이고 서로 수직입니다. (4)의 (iii)은 내적이 $0$ 이하라고만 말합니다.
:::
