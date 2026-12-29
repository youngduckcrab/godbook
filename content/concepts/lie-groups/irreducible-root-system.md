---
title: 기약 근계와 가장 높은 근
title_en: Irreducible Root Systems and the Highest Root
aliases: [기약 근계, 근계의 기약 성분, 가장 높은 근, 최고근, 긴 근과 짧은 근, 근계의 분해, irreducible root system, irreducible components of a root system, highest root, maximal root, long root, short root]
kind: theorem
field: lie-groups
msc: ["17B22", "20F55"]
level: undergrad
summary: "직교하는 두 조각으로 나뉘지 않는, 공집합이 아닌 근계를 기약이라 한다. 모든 근계는 서로 직교하는 기약 근계로 꼭 한 가지로 나뉘고, 기약인지는 밑만 보아도 안다. 기약 근계의 근의 길이는 많아야 두 가지이고, 길이가 같은 근은 바일 군으로 서로 옮겨지며, 모든 근보다 높은 근이 정확히 하나 있다."
requires: [root-system, two-roots-in-a-root-system, base-of-a-root-system, simple-reflections-and-height, weyl-group-of-a-root-system, orthogonal-vectors, orthogonal-complement, equivalence-relation, equivalence-class, partition, maximum-of-finite-set]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "23.1절 Cartan matrices and Dynkin diagrams, Definition 23.1 과 그 앞의 문단, Lemma 23.2, Proposition 23.3 과 증명 p.114; 23.9절의 길이의 비에 관한 문단 p.121–122; 32.2절 The maximal root p.164"
    checked: original
    note: "Lemma 23.2 와 Proposition 23.3 은 (1)과 (2)에 해당한다. 출처는 밑을 직교하는 조각으로 가장 잘게 나누어 분해를 얻고, 이 항목은 근 전체에서 수직이 아닌 두 근을 잇는 사슬로 나눈다. 32.2절은 가장 높은 근을 단순 리 대수의 딸림 표현의 최고 무게로 정한다. 이 항목은 표현을 쓰지 않고 (5)를 근계만으로 증명한다. 예 '좌표의 차로 된 근계의 가장 높은 근' 은 32.2절이 sl_n 에서 적는 (1, 0, …, 0, −1) 과 같다."
  - ref: geck-construction-of-semisimple-lie-algebras
    loc: "2절 Root systems and root strings, Remark 2.1 (b) p.2; 4절 Remark 4.9 p.9"
    checked: original
    note: "Remark 2.1 (b)는 (4)의 첫 문장이고 다른 책을 가리킨다. Remark 4.9 는 높이가 가장 큰 근이 하나뿐이라는 것을 쓴다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "3.2절 Finite root systems, Remark 3.2.8 p.131, Remark 3.2.16, Table 7, Exercise 3.2.17 p.134"
    checked: original
    note: "출처는 근의 길이가 많아야 두 가지라는 것과 가장 높은 근이 하나뿐이라는 것을 분류의 결과를 하나씩 살펴 얻는다. 가장 높은 근의 일반적인 논법은 다른 책을 가리킨다. 이 항목은 분류를 쓰지 않는다. Exercise 3.2.17 은 가장 높은 근이 긴 근이라는 것이고 (5)의 (iv)에 해당한다. 길이가 한 가지이면 모든 근을 긴 근이라 부르는 약속은 Remark 3.2.8 의 것과 같다. 예 '좌표의 차로 된 근계의 가장 높은 근' 은 Table 7 의 A_n 의 줄과, 예 '두 길이가 있는 근계' 의 가장 높은 근은 B_n 의 줄에서 n = 2 인 경우와 같다. 출처의 B_2 는 짧은 단순근의 번호가 1 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근계, $n(v, \alpha)$, 반사 $s_\alpha$, $\operatorname{span} X$, 쌍대 근계, 근계의 동형사상은 [[root-system|근계]]의 것이고, 밑, 단순근, 근의 계수, 양근은 [[base-of-a-root-system|근계의 밑]], 높이 $\operatorname{ht}$는 [[simple-reflections-and-height|단순근의 반사와 근의 높이]], 바일 군 $W(\Phi)$는 [[weyl-group-of-a-root-system|근계의 바일 군]]의 것이다. $\Phi$는 유한차원 실내적공간 $E$ 안의 근계이고 $\Delta = \{\alpha_1, \dots, \alpha_\ell\}$은 $\Phi$의 밑이며 $\alpha_i$는 서로 다르며, $s_i = s_{\alpha_i}$로 쓴다. $E$의 두 부분집합 $X$, $Y$가 **직교한다**는 것은 모든 $x \in X$, $y \in Y$에서 $x \perp y$라는 것이다.

**기약.** $\Phi$가 **기약**(irreducible)인 것은 정확히 $\Phi \ne \emptyset$이고, $\Phi = \Phi_1 \cup \Phi_2$이며 서로 직교하는 공집합이 아닌 두 부분집합 $\Phi_1$, $\Phi_2$가 없을 때이다. 공집합인 근계는 기약이 아니다.

다음이 성립한다.

1. (밑으로 판정하기) $\Phi$가 기약인 것은 정확히 $\Delta \ne \emptyset$이고, $\Delta = \Delta_1 \cup \Delta_2$이며 서로 직교하는 공집합이 아닌 두 부분집합 $\Delta_1$, $\Delta_2$가 없을 때이다.
2. (기약 성분) $\Phi$의 부분집합 $\Phi_1, \dots, \Phi_r$($r \ge 0$)이 있어, 이들은 둘씩 서로 직교하고, 합집합은 $\Phi$이며, 각 $\Phi_j$는 $E_j = \operatorname{span} \Phi_j$ 안의 기약 근계이다. 이런 부분집합들의 집합 $\{\Phi_1, \dots, \Phi_r\}$은 하나뿐이다. $\Phi_j$를 $\Phi$의 **기약 성분**(irreducible component)이라 한다.
   - (i) 서로 다른 기약 성분은 공통 원소가 없다. $r = 0$인 것은 정확히 $\Phi = \emptyset$일 때이고, $r = 1$인 것은 정확히 $\Phi$가 기약일 때이다.
   - (ii) 모든 $v \in E$는 $v_j \in E_j$로 $v = v_1 + \cdots + v_r$로 꼭 한 가지로 쓸 수 있고, $j \ne h$이면 $E_j$와 $E_h$는 직교한다. 모든 $w \in W(\Phi)$와 $j$에서 $w(\Phi_j) = \Phi_j$이다.
   - (iii) $\Delta \cap \Phi_j$는 $\Phi_j$의 밑이다. 거꾸로 $j$마다 $\Delta_j$가 $\Phi_j$의 밑이면 $\Delta_1 \cup \cdots \cup \Delta_r$은 $\Phi$의 밑이다.
3. (바일 군의 작용) $\Phi$가 기약이라 하자.
   - (i) $M$이 $E$의 부분공간이고 모든 $w \in W(\Phi)$에서 $w(M) \subseteq M$이면, $M = \{0_E\}$이거나 $M = E$이다.
   - (ii) $\alpha \in \Phi$이면 $\operatorname{span}\{w(\alpha) : w \in W(\Phi)\} = E$이다.
   - (iii) $\alpha, \beta \in \Phi$이면 $\langle w(\alpha), \beta \rangle \ne 0$인 $w \in W(\Phi)$가 있다.
4. (두 길이) $\Phi$가 기약이면 $\langle \alpha, \alpha \rangle$($\alpha \in \Phi$)의 값은 많아야 두 가지이다. 두 가지이면 큰 값은 작은 값의 $2$배이거나 $3$배이다. $\alpha, \beta \in \Phi$이고 $\langle \alpha, \alpha \rangle = \langle \beta, \beta \rangle$이면 $w(\alpha) = \beta$인 $w \in W(\Phi)$가 있다. 값이 두 가지일 때 큰 값을 갖는 근을 **긴 근**(long root), 작은 값을 갖는 근을 **짧은 근**(short root)이라 하고, 한 가지이면 모든 근을 긴 근이라 한다.
5. (가장 높은 근) $\Phi$가 기약이라 하자. 모든 $i$에서 $\theta + \alpha_i \notin \Phi$인 $\theta \in \Phi^+$가 정확히 하나 있다. 이 $\theta$를 $\Delta$에 관한 $\Phi$의 **가장 높은 근**(highest root)이라 한다. $\theta = m_1\alpha_1 + \cdots + m_\ell\alpha_\ell$이라 하자.
   - (i) 모든 $i$에서 $m_i \ge 1$이고 $\langle \theta, \alpha_i \rangle \ge 0$이다.
   - (ii) $\beta = k_1\alpha_1 + \cdots + k_\ell\alpha_\ell \in \Phi$이면 모든 $i$에서 $k_i \le m_i$이다. $\beta \ne \theta$이면 $\operatorname{ht}(\beta) < \operatorname{ht}(\theta)$이다.
   - (iii) $\beta \in \Phi^+$이면 $\theta + \beta \notin \Phi$이고 $\theta + \beta \ne 0_E$이다.
   - (iv) 모든 $\beta \in \Phi$에서 $\langle \beta, \beta \rangle \le \langle \theta, \theta \rangle$이다. 곧 $\theta$는 긴 근이다.
6. (동형과 쌍대) $\varphi$가 $\Phi$에서 근계 $\Phi'$으로의 동형사상이면, $\varphi$는 $\Phi$의 기약 성분을 $\Phi'$의 기약 성분으로 보낸다. 특히 $\Phi$가 기약인 것은 정확히 $\Phi'$이 기약일 때이다. $\Phi$가 기약이면 $\varphi$는 $\Delta$에 관한 가장 높은 근을 $\varphi(\Delta)$에 관한 가장 높은 근으로 보낸다. $\Phi$가 기약인 것은 정확히 $\Phi^\vee$가 기약일 때이다.
:::

:::english
Let $\Phi$ be a root system in a finite-dimensional real inner product space $E$ with base $\Delta=\{\alpha_1,\dots,\alpha_\ell\}$ (distinct $\alpha_i$), and put $s_i=s_{\alpha_i}$. Two subsets of $E$ are orthogonal if each element of one is orthogonal to each element of the other. $\Phi$ is **irreducible** if $\Phi\neq\emptyset$ and $\Phi$ is not the union of two nonempty orthogonal subsets. The empty root system is not irreducible.

1. $\Phi$ is irreducible iff $\Delta\ne\emptyset$ and $\Delta$ is not the union of two nonempty orthogonal subsets.
2. (Components) There are pairwise orthogonal subsets $\Phi_1,\dots,\Phi_r$ of $\Phi$ ($r\ge0$) with union $\Phi$ such that each $\Phi_j$ is an irreducible root system in $E_j=\operatorname{span}\Phi_j$. The set $\{\Phi_1,\dots,\Phi_r\}$ is unique; the $\Phi_j$ are the **irreducible components**. (i) Distinct components are disjoint; $r=0$ iff $\Phi=\emptyset$, and $r=1$ iff $\Phi$ is irreducible. (ii) Every $v\in E$ is uniquely $v_1+\dots+v_r$ with $v_j\in E_j$, the $E_j$ are pairwise orthogonal, and $w(\Phi_j)=\Phi_j$ for $w\in W(\Phi)$. (iii) $\Delta\cap\Phi_j$ is a base of $\Phi_j$; conversely, if $\Delta_j$ is a base of $\Phi_j$ for each $j$, then $\Delta_1\cup\dots\cup\Delta_r$ is a base of $\Phi$.
3. Let $\Phi$ be irreducible. (i) If a subspace $M$ of $E$ satisfies $w(M)\subseteq M$ for all $w\in W(\Phi)$, then $M=\{0\}$ or $M=E$. (ii) For $\alpha\in\Phi$ the vectors $w(\alpha)$, $w\in W(\Phi)$, span $E$. (iii) For $\alpha,\beta\in\Phi$ there is $w\in W(\Phi)$ with $\langle w(\alpha),\beta\rangle\neq0$.
4. (Two lengths) If $\Phi$ is irreducible, $\langle\alpha,\alpha\rangle$ takes at most two values for $\alpha\in\Phi$; if there are two, the larger is $2$ or $3$ times the smaller. If $\langle\alpha,\alpha\rangle=\langle\beta,\beta\rangle$, then $w(\alpha)=\beta$ for some $w\in W(\Phi)$. If there are two values, roots with the larger value are **long** and those with the smaller value **short**; if there is one value, all roots are called long.
5. (Highest root) Let $\Phi$ be irreducible. There is exactly one $\theta\in\Phi^+$ with $\theta+\alpha_i\notin\Phi$ for all $i$, the **highest root** with respect to $\Delta$. Write $\theta=m_1\alpha_1+\dots+m_\ell\alpha_\ell$. (i) $m_i\ge1$ and $\langle\theta,\alpha_i\rangle\ge0$ for all $i$. (ii) If $\beta=k_1\alpha_1+\dots+k_\ell\alpha_\ell\in\Phi$, then $k_i\le m_i$ for all $i$; if $\beta\neq\theta$, then $\operatorname{ht}(\beta)<\operatorname{ht}(\theta)$. (iii) If $\beta\in\Phi^+$, then $\theta+\beta\notin\Phi$ and $\theta+\beta\ne0$. (iv) $\langle\beta,\beta\rangle\le\langle\theta,\theta\rangle$ for all $\beta\in\Phi$; that is, $\theta$ is long.
6. An isomorphism $\varphi$ from $\Phi$ to a root system $\Phi'$ sends the irreducible components of $\Phi$ to those of $\Phi'$; in particular $\Phi$ is irreducible iff $\Phi'$ is. If $\Phi$ is irreducible, $\varphi$ sends the highest root with respect to $\Delta$ to the highest root with respect to $\varphi(\Delta)$. $\Phi$ is irreducible iff $\Phi^\vee$ is.
:::

## 직관

서로 수직인 두 공간에 근계를 하나씩 놓고 합치면 다시 근계입니다. 하지만 이것은 새로운 것이 아니라 둘을 나란히 둔 것뿐입니다. 한쪽의 거울은 다른 쪽을 건드리지 않습니다. 이렇게 나뉘지 않는 근계가 기약 근계이고, 모든 근계는 기약인 조각으로 꼭 한 가지로 나뉩니다. 소인수분해와 비슷하지만 증명은 더 쉽습니다. 수직이 아닌 두 근을 선으로 이어 놓고, 이어진 덩어리를 세면 됩니다.

기약이라는 말은 거울이 근을 골고루 섞는다는 뜻이기도 합니다. 어떤 근에서 출발해도 거울에 비추어 가다 보면 공간의 모든 방향이 나옵니다. 그래서 아무 두 근이나 하나를 옮겨 다른 하나와 수직이 아니게 할 수 있고, 수직이 아닌 두 근의 길이의 비는 이미 몇 가지로 묶여 있습니다. 기약인 근계에 길이가 세 가지일 수 없는 까닭입니다.

가장 높은 근은 양근의 사다리 꼭대기입니다. 어떤 양근에서 출발해 단순근을 더할 수 있는 만큼 더해 가도, 어떤 길로 가도 늘 같은 꼭대기에 닿습니다. 나뉘는 근계에서는 조각마다 꼭대기가 따로 있으니 이 말이 거짓이 됩니다.

## 증명

:::idea
(2)의 분해는 "수직이 아닌 근을 잇는 사슬"이 만드는 동치관계의 동치류입니다. (3)은 거울에 불변인 부분공간 $M$에 대해 모든 근이 $M$에 들거나 $M$과 직교한다는 관찰에서 나옵니다. (5)는 꼭대기의 계수가 모두 양수임을 먼저 보이고, 꼭대기가 둘이면 그 차가 근이 되어 한쪽이 꼭대기가 아니게 됨을 봅니다.
:::

:::hint
(3)에서 $v \in M$이고 $\langle v, \alpha \rangle \ne 0$이면 $v - s_\alpha(v)$는 어디에 속하고 무엇의 배수일까요?
:::

:::hint
(4)에서 길이가 같고 수직이 아닌 두 근 $\beta$, $\gamma$를 잡으세요. $n(\gamma, \beta) = -1$이면 $s_\gamma(\beta)$와 $s_\beta(s_\gamma(\beta))$는 무엇일까요?
:::

:::hint
(5)에서 $m_j = 0$인 단순근이 있다고 하고 $\langle \theta, \alpha_j \rangle$를 펼쳐 보세요. 서로 다른 단순근의 내적은 $0$ 이하입니다.
:::

:::proof
모든 근과 직교하는 벡터는 $0_E$뿐이고(근계의 (2)), $\Delta$는 $E$의 기저이므로 모든 단순근과 직교하는 벡터도 $0_E$뿐이다. 이것을 "비퇴화성"이라 부르자.

**(1)** $\Phi = \emptyset$인 것과 $\Delta = \emptyset$인 것은 같다($E = \{0_E\}$일 때이다). $\Phi \ne \emptyset$이라 하자.

$\Phi = \Phi_1 \cup \Phi_2$이고 두 부분집합이 직교하며 공집합이 아니라고 하자. $\Delta_j = \Delta \cap \Phi_j$로 두면 $\Delta = \Delta_1 \cup \Delta_2$이고 $\Delta_1$과 $\Delta_2$는 직교한다. $\Delta_1 = \emptyset$이면 $\Delta \subseteq \Phi_2$이므로 $\Phi_1$의 원소는 모든 단순근과 직교하고, 비퇴화성에 의해 $0_E$가 되어 모순이다. 따라서 $\Delta_1 \ne \emptyset$이고, 같은 까닭으로 $\Delta_2 \ne \emptyset$이다.

거꾸로 $\Delta = \Delta_1 \cup \Delta_2$이고 두 부분집합이 직교하며 공집합이 아니라고 하자. $D_j = \operatorname{span} \Delta_j$라 하면 $D_1$과 $D_2$는 직교한다([[orthogonal-vectors|직교하는 벡터]]의 (3)). $\alpha_i \in \Delta_1$이면 $s_i$는 $D_2$의 모든 원소를 그대로 두고, $v \in D_1$이면 $s_i(v) = v - n(v, \alpha_i)\alpha_i \in D_1$이다. $\alpha_i \in \Delta_2$일 때도 1과 2를 바꾸어 같다. 따라서 단순 반사의 곱은 $D_1$을 $D_1$ 안으로, $D_2$를 $D_2$ 안으로 보낸다. 근계의 바일 군의 (2)에 의해 모든 근은 단순근을 단순 반사의 곱으로 옮긴 것이므로 $D_1$이나 $D_2$에 속한다. 곧 $\Phi = (\Phi \cap D_1) \cup (\Phi \cap D_2)$이고, 두 집합은 직교하며 각각 $\Delta_1$, $\Delta_2$를 포함하므로 공집합이 아니다. $\Phi$는 기약이 아니다.

**(2)** $\alpha, \beta \in \Phi$에 대하여, $\gamma_0 = \alpha$, $\gamma_m = \beta$이고 이웃한 두 항이 직교하지 않는 $\Phi$의 원소의 열 $\gamma_0, \dots, \gamma_m$($m \ge 0$)이 있을 때 $\alpha \sim \beta$라 하자. 이런 열을 사슬이라 부르자. 길이가 하나인 열, 뒤집은 열, 이어 붙인 열을 생각하면 $\sim$은 [[equivalence-relation|동치관계]]이다. $\Phi$가 유한집합이므로 [[equivalence-class|동치류]]는 유한 개이고, 이것을 $\Phi_1, \dots, \Phi_r$라 하자. 서로 다른 동치류는 공통 원소가 없고 합집합은 $\Phi$이다([[partition|분할]]). 직교하지 않는 두 근은 같은 동치류에 속하므로 서로 다른 동치류는 직교한다. $\Phi_j$와 나머지 동치류의 합집합에 근계의 (6)의 (ii)를 쓰면 $\Phi_j$는 $E_j$ 안의 근계이다. $\Phi_j \ne \emptyset$이다. $\Phi_j = A \cup B$이고 $A$, $B$가 직교하며 공집합이 아니라고 하자. $a \in A$에서 $b \in B$로 가는 사슬의 모든 항은 $\Phi_j$에 속하고, $a \in A$이고 $b \in B$이므로 $A$의 원소 바로 다음에 $B$의 원소가 오는 자리가 있다. 그 두 항은 직교하여 사슬이라는 것에 어긋난다. 따라서 $\Phi_j$는 기약이다.

유일성을 보인다. $\Psi_1, \dots, \Psi_q$도 진술의 조건을 만족한다고 하자. 직교하지 않는 두 근 $\gamma$, $\gamma'$이 있고 $\gamma \in \Psi_k$이면 $\gamma'$은 $\Psi_k$와 직교하는 다른 $\Psi_h$에 속할 수 없으므로 $\gamma' \in \Psi_k$이다. 따라서 $\Psi_k$는 $\sim$의 동치류들의 합집합이다. 동치류를 둘 이상 포함하면 $\Psi_k$는 동치류 하나와 나머지로 직교하게 나뉘어 기약이 아니다. $\Psi_k \ne \emptyset$이므로 $\Psi_k$는 동치류 하나이다. 합집합이 $\Phi$이므로 모든 동치류가 나온다.

(i) 앞의 두 주장은 위에서 나왔다. $r = 1$이면 $\Phi = \Phi_1$은 기약이고, $\Phi$가 기약이면 $\Phi$ 하나로 된 모임이 조건을 만족하므로 유일성에 의해 $r = 1$이다.

(ii) $j \ne h$이면 $\Phi_j$와 $\Phi_h$가 직교하므로 직교하는 벡터의 (3)에 의해 $E_j$와 $E_h$도 직교한다. $E_1, \dots, E_r$의 원소의 합 전체는 $\Phi$를 포함하는 부분공간이므로 $E$이다. $v_1 + \cdots + v_r = v_1' + \cdots + v_r'$이고 $v_j, v_j' \in E_j$이면, $v_j - v_j'$은 $h \ne j$인 $v_h' - v_h$의 합과 같으므로 자기 자신과 직교하고 $0_E$이다. $\alpha \in \Phi_j$이면 근계의 (2)에 의해 $s_\alpha(\Phi_j) = \Phi_j$이고, $\alpha \in \Phi_h$, $h \ne j$이면 $s_\alpha$는 $\Phi_j$의 원소를 그대로 둔다. $W(\Phi)$의 원소는 이런 반사의 곱이므로 $\Phi_j$를 $\Phi_j$로 옮긴다.

(iii) $\Delta \cap \Phi_j$는 일차독립이다. $\beta = k_1\alpha_1 + \cdots + k_\ell\alpha_\ell \in \Phi_j$라 하고, 각 성분 $\Phi_h$에 속하는 단순근의 항 $k_i\alpha_i$의 합을 $\beta_h \in E_h$라 하자. $\beta = \beta_1 + \cdots + \beta_r$이고 $\beta \in E_j$이므로 (ii)의 유일성에 의해 $\beta = \beta_j$이다. 따라서 $\beta$는 $\Delta \cap \Phi_j$의 원소의 일차결합이고, 계수는 $\beta$의 $\Delta$에 관한 계수이므로 부호가 섞이지 않는 정수이다. 거꾸로 $\Delta_j$가 $\Phi_j$의 밑이라 하고 $\Delta' = \Delta_1 \cup \cdots \cup \Delta_r$라 하자. $\Delta'$의 원소의 일차결합이 $0_E$이면 (ii)에 의해 $j$마다 $\Delta_j$의 원소의 항의 합이 $0_E$이고, $\Delta_j$가 일차독립이므로 계수는 모두 $0$이다. $\Phi_j$의 근은 $\Delta_j$의 원소의, 부호가 섞이지 않는 정수 계수 일차결합이므로 $\Delta'$은 밑이다.

**(3)** (i) $\alpha \in \Phi$라 하자. $\langle v, \alpha \rangle \ne 0$인 $v \in M$이 있으면 $n(v, \alpha)\alpha = v - s_\alpha(v) \in M$이고 $n(v, \alpha) \ne 0$이므로 $\alpha \in M$이다. 따라서 모든 근은 $M$에 속하거나 $M$의 모든 원소와 직교한다. 곧 $\Phi$는 서로 직교하는 두 집합 $\Phi \cap M$과 $\Phi \cap M^\perp$의 합집합이다. 여기서 $M^\perp$는 [[orthogonal-complement|직교 여공간]]이다. $\Phi$가 기약이므로 둘 가운데 하나는 공집합이다. $\Phi \cap M = \emptyset$이면 $M$의 원소는 모든 근과 직교하므로 비퇴화성에 의해 $M = \{0_E\}$이다. $\Phi \cap M^\perp = \emptyset$이면 $\Phi \subseteq M$이므로 $M = E$이다.

(ii) $\{w(\alpha) : w \in W(\Phi)\}$는 $\Phi$의 부분집합이므로 유한집합이고, $W(\Phi)$의 원소는 이 집합을 자기 자신으로 옮긴다. 따라서 그 생성은 (i)의 조건을 만족하는 부분공간이고, $\alpha \ne 0_E$를 포함하므로 $E$이다. (iii) 모든 $w$에서 $\langle w(\alpha), \beta \rangle = 0$이면 $\beta$는 (ii)의 집합의 모든 원소와, 따라서 $E$의 모든 원소와 직교하여 $\beta = 0_E$가 되므로 모순이다.

**(4)** $\alpha, \beta \in \Phi$라 하자. (3)에 의해 $\langle w(\alpha), \beta \rangle \ne 0$인 $w$가 있다. $\gamma = w(\alpha)$로 두면 $\langle \gamma, \gamma \rangle = \langle \alpha, \alpha \rangle$이다. $\gamma = \pm\beta$이면 $\langle \alpha, \alpha \rangle = \langle \beta, \beta \rangle$이고, 그렇지 않으면 [[two-roots-in-a-root-system|근계의 두 근]]의 (2)에 의해 $\langle \alpha, \alpha \rangle$와 $\langle \beta, \beta \rangle$ 가운데 큰 것을 작은 것으로 나눈 값은 $1$, $2$, $3$ 가운데 하나이다. 길이의 제곱의 값이 $a < b < c$로 셋이라면 $b/a$와 $c/b$는 $2$나 $3$이고 $c/a = (b/a)(c/b) \ge 4$가 되어 모순이다.

$\langle \alpha, \alpha \rangle = \langle \beta, \beta \rangle$라 하고 $\gamma$를 위와 같이 잡자. $\gamma$를 $W(\Phi)$의 원소로 $\beta$로 옮기면 된다. $\gamma = \beta$이면 $1$이, $\gamma = -\beta$이면 $s_\beta$가 그런 원소이다. $\gamma \ne \pm\beta$라 하자. 근계의 두 근의 (2)에 의해 $n(\gamma, \beta) = n(\beta, \gamma)$는 $1$이거나 $-1$이다. 이 수가 $1$이면 $\gamma$를 $s_\gamma(\gamma) = -\gamma$로 바꾸면 되므로 $-1$이라 하자. 그러면
$$
\begin{aligned}
s_\beta(s_\gamma(\beta)) &= s_\beta(\beta + \gamma) \\
&= -\beta + (\gamma + \beta) = \gamma
\end{aligned}
$$
이므로 $(s_\beta s_\gamma)^{-1}(\gamma) = \beta$이다.

**(5)** $\Phi \ne \emptyset$은 유한집합이므로 높이가 가장 큰 근 $\theta$가 있다([[maximum-of-finite-set|유한집합의 최댓값]]). $\operatorname{ht}(\theta) \ge 1$이므로 $\theta \in \Phi^+$이고, $\theta + \alpha_i$가 근이면 높이가 더 크므로 모든 $i$에서 $\theta + \alpha_i \notin \Phi$이다. 존재가 증명되었다.

이제 $\theta = m_1\alpha_1 + \cdots + m_\ell\alpha_\ell$이 모든 $i$에서 $\theta + \alpha_i \notin \Phi$인 임의의 양근이라 하자. $\langle \theta, \alpha_i \rangle \ge 0$이다. $\theta = \alpha_i$이면 분명하고, $\theta \ne \alpha_i$이면 $\theta$는 양근이므로 $-\alpha_i$도 아니고, $\langle \theta, \alpha_i \rangle < 0$이라면 근계의 두 근의 (3)에 의해 $\theta + \alpha_i \in \Phi$이기 때문이다.

모든 $m_i$가 양수임을 보인다. $\Delta_1 = \{\alpha_i : m_i \ge 1\}$, $\Delta_2 = \{\alpha_i : m_i = 0\}$이라 하자. $\theta \ne 0_E$이므로 $\Delta_1 \ne \emptyset$이다. $\Delta_2 \ne \emptyset$이면 (1)에 의해 직교하지 않는 $\alpha_h \in \Delta_1$과 $\alpha_j \in \Delta_2$가 있다. 근계의 밑의 (4)의 (iii)에 의해 서로 다른 단순근의 내적은 $0$ 이하이므로 $\langle \theta, \alpha_j \rangle$는 $\alpha_i \in \Delta_1$에 대한 $0$ 이하인 수 $m_i\langle \alpha_i, \alpha_j \rangle$의 합이고, $i = h$인 항은 음수이다. 이것은 $\langle \theta, \alpha_j \rangle \ge 0$에 어긋난다. 따라서 (i)이 성립한다.

유일성을 보인다. $\theta'$도 모든 $i$에서 $\theta' + \alpha_i \notin \Phi$인 양근이고 $\theta' \ne \theta$라 하자. $\theta'$의 계수를 $m_i'$이라 하면 $m_i' \ge 1$이고
$$
\begin{aligned}
\langle \theta, \theta' \rangle &= m_1'\langle \theta, \alpha_1 \rangle + \cdots \\
&\quad + m_\ell'\langle \theta, \alpha_\ell \rangle
\end{aligned}
$$
의 항은 모두 $0$ 이상이다. 비퇴화성에 의해 $\langle \theta, \alpha_i \rangle$ 가운데 $0$이 아닌 것이 있으므로 $\langle \theta, \theta' \rangle > 0$이다. 둘 다 양근이므로 $\theta' \ne -\theta$이고, 근계의 두 근의 (3)에 의해 $\gamma = \theta - \theta'$과 $-\gamma$는 근이다. $\gamma \in \Phi^+$이면 $\theta' + \gamma = \theta \in \Phi$이므로 단순근의 반사와 근의 높이의 (6)에 의해 $\theta' + \alpha_i \in \Phi$인 $i$가 있어 모순이다. $-\gamma \in \Phi^+$이면 $\theta$와 $\theta'$의 역할을 바꾸어 같은 모순을 얻는다.

(ii) $\beta \in \Phi^-$이면 $k_i \le 0 < m_i$이다. $\beta \in \Phi^+$라 하자. 모든 $i$에서 $\alpha_i$의 계수가 $k_i$ 이상인 양근 전체는 $\beta$를 원소로 갖는 유한집합이다. 그 가운데 높이가 가장 큰 $\gamma$를 잡으면 모든 $i$에서 $\gamma + \alpha_i \notin \Phi$이므로 $\gamma = \theta$이다. 따라서 $k_i \le m_i$이다. $\beta \ne \theta$이면 $k_i < m_i$인 $i$가 있으므로 $\operatorname{ht}(\beta) < \operatorname{ht}(\theta)$이다.

(iii) $\theta + \beta$의 계수의 합은 $\operatorname{ht}(\theta) + \operatorname{ht}(\beta) > \operatorname{ht}(\theta) > 0$이므로 $\theta + \beta \ne 0_E$이고, (ii)에 의해 근이 아니다.

(iv) 근계의 바일 군의 (4)에 의해 모든 $i$에서 $\langle w(\beta), \alpha_i \rangle \ge 0$인 $w \in W(\Phi)$가 있다. $\gamma = w(\beta)$는 근이고 $\langle \gamma, \gamma \rangle = \langle \beta, \beta \rangle$이다. $\gamma$의 계수가 모두 $0$ 이하이면 $\langle \gamma, \gamma \rangle \le 0$이 되므로 $\gamma \in \Phi^+$이다. (ii)에 의해 $\theta - \gamma$는 단순근의 $0$ 이상인 정수 계수 일차결합이므로, $\langle \theta, \alpha_i \rangle \ge 0$과 $\langle \gamma, \alpha_i \rangle \ge 0$에서 $\langle \theta - \gamma, \theta \rangle \ge 0$과 $\langle \theta - \gamma, \gamma \rangle \ge 0$을 얻는다. 따라서
$$
\langle \theta, \theta \rangle \ge \langle \gamma, \theta \rangle \ge \langle \gamma, \gamma \rangle = \langle \beta, \beta \rangle
$$
이다.

**(6)** $\alpha, \beta \in \Phi$이면 $\alpha \perp \beta$인 것은 정확히 $n(\beta, \alpha) = 0$일 때이므로, $\varphi$는 근의 직교를 양쪽 방향으로 보존한다. 따라서 $\varphi$는 (2)의 증명의 사슬을 사슬로 보내고, 동치류를 동치류로 보낸다. $\varphi$는 선형이고 $\varphi(\Phi) = \Phi'$이므로 $\theta + \alpha_i \notin \Phi$이면 $\varphi(\theta) + \varphi(\alpha_i) \notin \Phi'$이다. 근계의 밑의 (5)에 의해 $\varphi(\theta)$는 $\varphi(\Delta)$에 관한 양근이므로 (5)의 유일성에 의해 가장 높은 근이다. $\alpha^\vee$는 $\alpha$의 양수배이므로 두 쌍대근이 직교하는 것은 정확히 두 근이 직교할 때이고, 마지막 주장이 나온다.
:::

## 예시와 반례

:::example[좌표의 차로 된 근계의 가장 높은 근]
$n \ge 2$이고 $E$가 좌표의 합이 $0$인 $\mathbb{R}^n$의 벡터 전체일 때 $\Phi = \{e_i - e_j : i \ne j\}$는 기약입니다. 밑 $\alpha_i = e_i - e_{i+1}$에서 이웃한 단순근의 내적은 $-1$이므로, 공집합이 아닌 두 조각으로 나누면 어딘가에서 이웃한 둘이 갈라져 두 조각이 직교하지 않습니다. 가장 높은 근은
$$
\begin{aligned}
\theta &= e_1 - e_n \\
&= \alpha_1 + \alpha_2 + \cdots + \alpha_{n-1}
\end{aligned}
$$
이고 높이는 $n - 1$입니다.
:::

:::example[두 길이가 있는 근계]
$\mathbb{R}^2$의 근계 $\{\pm e_1, \pm e_2, \pm e_1 \pm e_2\}$는 기약이고 길이의 제곱은 $1$과 $2$입니다. 밑 $\alpha = e_1 - e_2$, $\beta = e_2$에 관한 가장 높은 근은 $\alpha + 2\beta = e_1 + e_2$이고, 이것은 긴 근입니다. 짧은 근 $e_1$, $e_2$와 그 부호를 바꾼 것은 좌표의 부호 바꾸기와 맞바꾸기로 서로 옮겨지고, 긴 근 네 개도 그렇습니다.
:::

:::counterexample[기약이 아니면 꼭대기가 여럿이다]
$\mathbb{R}^2$의 근계 $\{\pm e_1, \pm e_2\}$는 기약이 아니고, 기약 성분은 $\{e_1, -e_1\}$과 $\{e_2, -e_2\}$입니다. 밑 $\{e_1, e_2\}$에 관해 $e_1$과 $e_2$는 모두 어떤 단순근을 더해도 근이 되지 않는 양근입니다. $e_1$에서 $e_2$의 계수는 $0$입니다. 길이가 같은 $e_1$과 $e_2$는 바일 군으로 서로 옮겨지지도 않습니다. 길이가 같으면 서로 옮겨진다는 (4)의 주장과 (5)가 모두 깨집니다.
:::

:::counterexample[양근이라는 조건을 빼면]
(5)에서 $\theta$를 양근 가운데서 찾는 것이 중요합니다. $\Phi = \{\alpha, -\alpha\}$와 밑 $\{\alpha\}$에서 $-\alpha + \alpha = 0$은 근이 아니므로, $-\alpha$도 "단순근을 더하면 근이 아니다"를 만족합니다. 하지만 $-\alpha$는 높이가 $-1$이고, 가장 높은 근은 $\alpha$입니다.
:::

## 확인 질문

:::check[길이가 세 가지인 근계가 있을까요?]
있습니다. $\{\pm e_1, \pm 2e_2, \pm 3e_3\}$은 $\mathbb{R}^3$ 안의 근계이고 길이가 $1$, $2$, $3$입니다. 기약 성분이 셋이므로 (4)에 어긋나지 않습니다. 직교하는 성분의 길이는 서로 아무 관계가 없습니다.
:::

:::check[기약 근계에서 가장 높은 근의 높이가 1 이면 그 근계는 무엇일까요?]
(5)의 (i)에 의해 $\operatorname{ht}(\theta) \ge \ell$이므로 $\ell \le 1$이고, 기약이면 공집합이 아니므로 $\ell = 1$입니다. 곧 $\Phi = \{\alpha, -\alpha\}$입니다.
:::
