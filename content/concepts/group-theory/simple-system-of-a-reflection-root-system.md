---
title: 단순계와 양근
title_en: Simple Systems and Positive Roots
aliases: [반사 근계의 단순계, 반사 근계의 단순근, 반사 근계의 양근, 양근계, simple system, positive system, simple roots of a reflection group]
kind: theorem
field: group-theory
msc: ["20F55", "51F15"]
level: undergrad
summary: "반사 근계의 단순계는 일차독립인 부분집합으로서, 모든 근을 계수의 부호가 고른 실수 계수의 결합으로 나타내는 것이다. 어느 근과도 직교하지 않는 벡터가 근을 반으로 가르면, 양의 반쪽을 양근으로 갖는 단순계가 정확히 하나 있고, 모든 단순계는 이렇게 얻어진다."
requires: [reflection-root-system, finite-reflection-group, root-system, base-of-a-root-system, inner-product-space, norm-in-inner-product-space, orthogonal-map, linear-independence, linear-combination-and-span, basis, dimension, linear-map-determined-by-basis, riesz-representation-theorem, well-ordering-principle, finite-set]
proof: full
sources:
  - ref: singla-finite-coxeter-groups
    loc: "1.3절, Theorem 1.19 (1)과 그 뒤의 문단 p.5"
    checked: original
    note: "출처는 이런 부분집합이 있고 공간 전체의 기저라고 증명 없이 적으며, 그것을 base 라 부른다. 이 항목은 근들이 공간을 생성한다고 가정하지 않으므로 단순계는 공간 전체가 아니라 근들이 생성하는 부분공간의 기저이다. 출처가 base 라 부르는 것과 달리, 이 사이트의 밑은 계수가 정수인 것이고 (4)가 둘을 잇는다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.2절, 양의 근계와 단순계의 문단 p.17"
    checked: original
    note: "근을 지나지 않는 초평면으로 근을 둘로 가르고, 양의 반쪽이 이루는 뿔의 가장자리 반직선을 주는 근 전체를 단순계로 잡는다. 그것이 공간의 기저라는 것은 (not obvious)라고만 적고, 단순계와 양근이 서로를 정한다는 것은 다른 책을 인용한다. 이 항목은 뿔 대신 원소가 가장 적은 생성 부분집합을 잡아 증명한다. 예시 '정십각형의 단순계'는 Figure 2.2 (p.17)의 단순계 {α, β}와 같은 모양이다."
  - ref: geck-malle-reflection-groups
    loc: "2.11. Root systems, p.16"
    checked: original
    note: "출처는 일차독립이고 모든 근의 계수의 부호가 섞이지 않는 부분집합을 단순계라 하며, 이 항목처럼 공간을 생성할 것을 요구하지 않는다. 단순계가 있다는 것은 증명 없이 적는다. 서로 다른 두 단순근의 내적에 관한 부등식은 출처에 0 이상이라고 인쇄되어 있고, 이 항목이 증명하는 것은 0 이하라는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 계산과 출처 위치를 다시 확인하고 빠진 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$E$, $E'$은 유한차원 실내적공간이고 $\Phi$는 $E$ 안의 [[reflection-root-system|반사 근계]]이다. $n(v, \alpha)$, $s_\alpha$, $\operatorname{span} X$는 [[root-system|근계]], $\hat{\Phi}$와 계수는 반사 근계, $W(\Phi)$는 [[finite-reflection-group|유한 반사군]]의 것이다. 유한 부분집합이 [[linear-independence|일차독립]]이라는 것은 그 원소를 서로 다르게 늘어놓은 열이 일차독립이라는 것이다.

**단순계.** $\Phi$의 부분집합 $\Delta = \{\alpha_1, \dots, \alpha_r\}$($r \ge 0$이고 $\alpha_i$는 서로 다르다)이 $\Phi$의 **단순계**(simple system)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (i) $\Delta$는 일차독립이다.
- (ii) 모든 $\beta \in \Phi$는 실수 $k_1, \dots, k_r$로 $\beta = k_1\alpha_1 + \cdots + k_r\alpha_r$로 쓸 수 있고, 이 실수들은 모두 $0$ 이상이거나 모두 $0$ 이하이다.

(i)에 의해 (ii)의 실수는 $\beta$마다 하나로 정해지고, 이것을 $\beta$의 ($\Delta$에 관한) **계수**라 한다. $\Delta$의 원소를 **단순근**, 계수가 모두 $0$ 이상인 근을 **양근**(positive root), 모두 $0$ 이하인 근을 **음근**(negative root)이라 하고, 양근 전체를 $\Phi^+$, 음근 전체를 $\Phi^-$로 쓴다. $\Delta$를 밝혀야 하면 $\Phi^+_\Delta$로 쓴다.

**벡터가 정하는 양근.** [[base-of-a-root-system|근계의 밑]]에서와 같이, $t \in E$가 모든 $\alpha \in \Phi$에서 $\langle t, \alpha \rangle \ne 0$이면 $t$를 $\Phi$-**정칙**이라 하고, 이때 $\Phi^+(t) = \{\alpha \in \Phi : \langle t, \alpha \rangle > 0\}$으로 둔다. $\Phi$-정칙인 벡터는 언제나 있다(근계의 밑의 (1)).

다음이 성립한다. (1), (5), (6), (7)에서 $\Delta$는 $\Phi$의 단순계이다.

1. (첫 성질)
   - (i) $\Phi = \Phi^+ \cup \Phi^-$, $\Phi^+ \cap \Phi^- = \emptyset$, $\Phi^- = -\Phi^+$이고 $\Delta \subseteq \Phi^+$이다.
   - (ii) $\Delta$는 $\operatorname{span} \Phi$의 기저이다. 따라서 $\Delta$의 원소의 개수는 $\Phi$의 계수이다.
   - (iii) $\alpha, \beta \in \Delta$이고 $\alpha \ne \beta$이면 $\langle \alpha, \beta \rangle \le 0$이다.
2. (존재와 유일성) $t \in E$가 $\Phi$-정칙이면, $\Phi^+_\Delta = \Phi^+(t)$인 $\Phi$의 단순계 $\Delta$가 정확히 하나 있다. 특히 모든 반사 근계에 단순계가 있고, 양근 전체의 집합이 같은 두 단순계는 같다.
3. (모든 단순계의 모양) $\Delta$가 $\Phi$의 단순계이면, 모든 $\alpha \in \Delta$에서 $\langle t, \alpha \rangle > 0$인 $t \in E$가 있다. 그런 $t$는 모두 $\Phi$-정칙이고 $\Phi^+_\Delta = \Phi^+(t)$이다.
4. (근계이면 밑과 같다) $\Phi$가 $E$ 안의 근계이면, $\Phi$의 부분집합이 단순계인 것은 정확히 밑일 때이고, 양근 전체의 집합도 두 뜻에서 같다.
5. (직교사상) $T : E \to E'$이 직교사상이면 $T(\Delta)$는 $T(\Phi)$의 단순계이고 그 양근 전체는 $T(\Phi^+_\Delta)$이다. 특히 $w \in W(\Phi)$이면 $w(\Delta)$는 $\Phi$의 단순계이고 그 양근 전체는 $w(\Phi^+_\Delta)$이다.
6. (단순근의 일부) $\Delta' \subseteq \Delta$이고 $D = \operatorname{span} \Delta'$이면, $\Delta'$은 반사 근계 $\Phi \cap D$의 단순계이고 그 양근 전체는 $\Phi^+ \cap D$이다. $\beta \in \Phi$에 대하여 $\beta \in D$인 것은 정확히 $\Delta - \Delta'$의 단순근의 계수가 모두 $0$일 때이다.
7. (길이를 $1$로 고치기) $\hat{\Delta}$는 $\hat{\Phi}$의 단순계이고, 그 양근 전체는 $\{\hat{\beta} : \beta \in \Phi^+\}$이다.
:::

:::english
Let $\Phi$ be a reflection root system in $E$. A subset $\Delta = \{\alpha_1,\dots,\alpha_r\}\subseteq\Phi$ is a **simple system** if it is linearly independent and every $\beta\in\Phi$ is a combination $\sum k_i\alpha_i$ with real coefficients that are all $\ge 0$ or all $\le 0$. Its elements are **simple roots**; $\Phi^+$ and $\Phi^-$ are the sets of roots with all coefficients $\ge0$, resp. $\le0$. If $\langle t,\alpha\rangle\neq0$ for all $\alpha\in\Phi$, call $t$ $\Phi$-regular and put $\Phi^+(t)=\{\alpha\in\Phi : \langle t,\alpha\rangle>0\}$.

1. (i) $\Phi$ is the disjoint union of $\Phi^+$ and $\Phi^- = -\Phi^+$, and $\Delta\subseteq\Phi^+$. (ii) $\Delta$ is a basis of $\operatorname{span}\Phi$, so $|\Delta|$ is the rank. (iii) $\langle\alpha,\beta\rangle\le0$ for distinct $\alpha,\beta\in\Delta$.
2. For each $\Phi$-regular $t$ there is exactly one simple system with $\Phi^+ = \Phi^+(t)$. In particular simple systems exist, and a simple system is determined by its positive roots.
3. For every simple system $\Delta$ there is $t$ with $\langle t,\alpha\rangle>0$ for all $\alpha\in\Delta$; every such $t$ is $\Phi$-regular and $\Phi^+_\Delta=\Phi^+(t)$.
4. If $\Phi$ is a root system in $E$, simple systems are the same as bases, with the same positive roots.
5. If $T$ is linear and orthogonal, $T(\Delta)$ is a simple system of $T(\Phi)$ with positive roots $T(\Phi^+_\Delta)$; in particular this applies to $w\in W(\Phi)$.
6. If $\Delta'\subseteq\Delta$ and $D=\operatorname{span}\Delta'$, then $\Delta'$ is a simple system of $\Phi\cap D$ with positive roots $\Phi^+\cap D$, and $\beta\in\Phi$ lies in $D$ iff its coefficients at $\Delta-\Delta'$ vanish.
7. $\hat\Delta$ is a simple system of $\hat\Phi$ with positive roots $\{\hat\beta : \beta\in\Phi^+\}$.
:::

## 직관

근은 두 개씩 마주 보고 있으므로 반은 군더더기입니다. 원점을 지나고 어느 근도 품지 않는 벽을 하나 세우면 근이 반으로 갈리고, 한쪽을 양근이라 부를 수 있습니다. 벽에 수직인 벡터가 $t$입니다. 양근들은 벽의 한쪽에 부챗살처럼 펼쳐져 있고, 그 부채의 맨 가장자리에 있는 살이 단순근입니다. 안쪽의 살은 가장자리의 살을 양수배로 섞어 얻습니다.

근계의 밑에서는 섞는 수가 정수였습니다. 여기서는 실수입니다. 정십각형의 꼭짓점에서는 황금비가 나옵니다. 그래서 "양근 두 개의 합으로 쪼개지지 않는 양근"이라는 밑의 설명을 그대로 쓸 수 없습니다. 정수가 아닌 계수로 섞인 근은 두 근의 합으로 쪼개지지 않을 수도 있기 때문입니다. 대신 양근 전체를 섞어 낼 수 있는 부분집합 가운데 원소가 가장 적은 것을 잡습니다. 더 뺄 것이 없다는 사실이 모든 것을 말해 줍니다.

단순근 두 개가 언제나 직각이나 둔각을 이룬다는 (1)의 (iii)은 왜일까요? 예각이라면 하나를 다른 하나의 거울에 비춘 근이 두 단순근의 "양수배 빼기 양수배"가 되어, 계수의 부호가 섞입니다.

## 증명

:::idea
존재가 핵심입니다. $\Phi^+(t)$를 음이 아닌 계수로 모두 만드는 부분집합 가운데 원소가 가장 적은 것 $\Delta$를 잡습니다. $\Delta$의 두 원소가 예각을 이루면, 반사로 얻은 근을 $\Delta$로 전개해 한 원소를 뺄 수 있거나 $t$와의 내적이 모순을 냅니다. 그래서 둘씩 내적이 $0$ 이하이고, 그런 벡터들이 한쪽 반공간에 있으면 일차독립입니다.
:::

:::hint
$\alpha, \beta \in \Delta$이고 $c = n(\beta, \alpha) > 0$이라 해 보세요. $\beta - c\alpha$와 $c\alpha - \beta$ 가운데 하나는 $\Phi^+(t)$에 있습니다. 그것을 $\Delta$의 원소로 쓰고 $\beta$의 항이나 $\alpha$의 항을 한쪽으로 모으면 어떻게 될까요?
:::

:::hint
유일성에서는 $\alpha \in \Delta$를 다른 단순계 $\Delta'$의 원소로 쓰고, 그것을 다시 $\Delta$의 원소로 써 보세요. 음이 아닌 수를 더해 $0$이 되려면 모두 $0$이어야 합니다.
:::

:::proof
계수가 모두 $0$ 이상인 일차결합을 음이 아닌 결합이라 부르자.

**(1)** (i) $\Phi = \Phi^+ \cup \Phi^-$는 조건 (ii)이다. 두 집합에 함께 속하는 근은 계수가 모두 $0$이어서 $0_E$가 되므로 없다. $\beta \in \Phi$이면 $-\beta \in \Phi$이고 계수의 부호가 모두 바뀌므로 $\Phi^- = -\Phi^+$이다. 단순근의 계수는 하나가 $1$이고 나머지가 $0$이다.

(ii) $\Delta$는 일차독립이고, $\Delta \subseteq \Phi \subseteq \operatorname{span} \Delta$이므로 $\operatorname{span} \Delta = \operatorname{span} \Phi$이다.

(iii) $c = n(\beta, \alpha)$라 하면 $s_\alpha(\beta) = \beta - c\alpha \in \Phi$이다. 이 근의 $\beta$의 계수는 $1$이고 $\alpha$의 계수는 $-c$이므로 $-c \ge 0$이다. $c$는 $\langle \beta, \alpha \rangle$의 양수배이므로 $\langle \alpha, \beta \rangle \le 0$이다.

**(2)** *존재.* $P = \Phi^+(t)$로 두자. $t$가 $\Phi$-정칙이므로 $\beta \in \Phi$이면 $\beta$와 $-\beta$ 가운데 정확히 하나가 $P$에 속한다. $P$의 모든 원소를 음이 아닌 결합으로 나타낼 수 있는 $P$의 부분집합을 넉넉한 집합이라 부르자. $P$ 자신이 넉넉하므로 넉넉한 집합이 있고, [[well-ordering-principle|정렬 원리]]의 (3)에 의해 원소가 가장 적은 넉넉한 집합 $\Delta$를 잡을 수 있다. 그러면 $\Delta$에서 원소를 하나 뺀 집합은 넉넉하지 않다. $\delta \in \Delta$가 $\Delta - \{\delta\}$의 음이 아닌 결합이면 $\Delta - \{\delta\}$도 넉넉하므로, 이런 $\delta$는 없다. 이것을 최소성이라 부르자.

$\alpha, \beta \in \Delta$, $\alpha \ne \beta$이고 $\langle \alpha, \beta \rangle > 0$이라 가정하자. $c = n(\beta, \alpha) > 0$이고 $\beta - c\alpha = s_\alpha(\beta) \in \Phi$이다. 아래에서 $k_\gamma$($\gamma \in \Delta$)는 $0$ 이상인 실수이다.

- $\beta - c\alpha \in P$인 경우. $\beta - c\alpha = \sum_{\gamma \in \Delta} k_\gamma \gamma$로 쓰면
  $$
  (1 - k_\beta)\beta = c\alpha + \sum_{\gamma \ne \beta} k_\gamma \gamma
  $$
  이다. $k_\beta < 1$이면 $1 - k_\beta$로 나누어 $\beta$가 $\Delta - \{\beta\}$의 음이 아닌 결합이 되므로 최소성에 어긋난다. $k_\beta \ge 1$이면 양변과 $t$의 내적을 비교하자. 왼쪽은 $0$ 이하이고 오른쪽은 $c\langle \alpha, t \rangle > 0$ 이상이므로 모순이다.
- $c\alpha - \beta \in P$인 경우. $c\alpha - \beta = \sum_{\gamma \in \Delta} k_\gamma \gamma$로 쓰면
  $$
  (c - k_\alpha)\alpha = \beta + \sum_{\gamma \ne \alpha} k_\gamma \gamma
  $$
  이다. $k_\alpha < c$이면 $\alpha$가 $\Delta - \{\alpha\}$의 음이 아닌 결합이 되어 최소성에 어긋난다. $k_\alpha \ge c$이면 $t$와의 내적이 왼쪽은 $0$ 이하이고 오른쪽은 $\langle \beta, t \rangle > 0$ 이상이므로 모순이다.

따라서 $\Delta$의 서로 다른 두 원소의 내적은 $0$ 이하이다. $\Delta$의 모든 원소와 $t$의 내적은 양수이므로 근계의 밑의 (6)에 의해 $\Delta$는 일차독립이다. $\beta \in \Phi$이면 $\beta$와 $-\beta$ 가운데 $P$에 속하는 것이 $\Delta$의 음이 아닌 결합이므로 조건 (ii)도 성립한다. 곧 $\Delta$는 단순계이고 $P \subseteq \Phi^+_\Delta$이다. $\beta \in \Phi^+_\Delta$이고 $\beta \notin P$이면 $-\beta \in P \subseteq \Phi^+_\Delta$이므로 $\beta \in \Phi^+ \cap \Phi^-$가 되어 (1)의 (i)에 어긋난다. 따라서 $\Phi^+_\Delta = P$이다.

*유일성.* $\Delta$와 $\Delta'$이 양근 전체의 집합이 같은 단순계라 하고 $\alpha \in \Delta$라 하자. $\alpha$는 $\Delta'$에 관해 양근이므로 $\alpha = \sum_{\delta \in \Delta'} c_\delta \delta$($c_\delta \ge 0$)로 쓸 수 있고, $\delta \in \Delta'$은 $\Delta$에 관해 양근이므로 $\delta = \sum_{\gamma \in \Delta} d_{\delta\gamma} \gamma$($d_{\delta\gamma} \ge 0$)로 쓸 수 있다. $\Delta$가 일차독립이므로 $\gamma \ne \alpha$이면
$$
\sum_{\delta \in \Delta'} c_\delta d_{\delta\gamma} = 0
$$
이고, 각 항이 $0$ 이상이므로 모두 $0$이다. $\alpha \ne 0_E$이므로 $c_\delta > 0$인 $\delta$가 있다. 이 $\delta$에서는 $\gamma \ne \alpha$이면 $d_{\delta\gamma} = 0$이므로 $\delta = d_{\delta\alpha}\alpha$이고, $\delta \ne 0_E$이므로 $d_{\delta\alpha} > 0$이다. $\mathbb{R}\alpha \cap \Phi = \{\alpha, -\alpha\}$이므로 $\delta = \alpha$이고, $\alpha \in \Delta'$이다. 따라서 $\Delta \subseteq \Delta'$이고, 역할을 바꾸면 $\Delta = \Delta'$이다. 이 논의는 양근 전체의 집합이 같다는 것만 썼으므로 진술의 마지막 주장이기도 하다. $\Phi$-정칙인 벡터가 있으므로 단순계는 언제나 있다.

**(3)** $D = \operatorname{span} \Phi$로 두자. $\Delta$가 $D$의 기저이므로 모든 $\alpha \in \Delta$에서 값이 $1$인 선형사상 $f : D \to \mathbb{R}$가 있고([[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (2)), $f(x) = \langle x, t \rangle$인 $t \in D$가 있다([[riesz-representation-theorem|리스 표현 정리]]의 (1)). 이제 $t$가 모든 $\alpha \in \Delta$에서 $\langle t, \alpha \rangle > 0$인 벡터라 하자. $\beta \in \Phi^+$의 계수는 $0$ 이상이고 모두 $0$은 아니므로 $\langle t, \beta \rangle > 0$이고, $\beta \in \Phi^-$이면 $\langle t, \beta \rangle < 0$이다. 따라서 $t$는 $\Phi$-정칙이고 $\Phi^+(t) = \Phi^+_\Delta$이다.

**(4)** 밑의 정의는 단순계의 정의에서 계수를 정수로 못박은 것이므로 밑은 단순계이고, 계수가 하나로 정해지므로 양근도 같다. 거꾸로 $\Delta$가 단순계라 하자. (3)에 의해 $\Phi^+_\Delta = \Phi^+(t)$인 $\Phi$-정칙인 $t$가 있다. 근계의 밑의 (2)에 의해 양근 전체가 $\Phi^+(t)$인 밑이 있고, 이것은 단순계이므로 (2)의 유일성에 의해 $\Delta$와 같다.

**(5)** 직교사상 $T$는 단사인 선형사상이므로 $T(\Delta)$는 일차독립이고, $\beta = \sum k_i \alpha_i$이면 $T\beta = \sum k_i T\alpha_i$이다. $T(\Phi)$는 반사 근계이므로(반사 근계의 (4)의 (iii)) 주장이 나온다. $w \in W(\Phi)$는 직교사상이고 $w(\Phi) = \Phi$이다(유한 반사군의 (1)).

**(6)** $\Phi \cap D$는 반사 근계이다(반사 근계의 (4)의 (i)). $\Delta' \subseteq \Phi \cap D$는 일차독립이다. $\beta \in \Phi \cap D$는 $\Delta'$의 일차결합이고, 이것은 $\Delta$의 일차결합이기도 하므로 계수의 유일성에 의해 $\Delta$에 관한 계수와 같다. 따라서 계수의 부호가 고르고, $\Delta - \Delta'$의 계수는 $0$이다. 거꾸로 $\Delta - \Delta'$의 계수가 모두 $0$이면 $\beta \in D$이다.

**(7)** $\hat{\Delta}$의 원소는 $\Delta$의 원소의 양수배이므로 $\hat{\Delta}$는 일차독립이다. $\beta = \sum k_i \alpha_i$이면 $\hat{\beta}$의 $\hat{\alpha}_i$의 계수는 $\lVert \beta \rVert^{-1} k_i \lVert \alpha_i \rVert$이고 $k_i$와 부호가 같다. $\hat{\Phi}$가 반사 근계라는 것은 반사 근계의 (3)이다.
:::

## 예시와 반례

:::example[정십각형의 단순계]
$\mathbb{R}^2$에서 $\omega$가 실수일 때 $u(\omega) = (\cos\omega, \sin\omega)$로 쓰고, $\Phi = \{u(k\pi/5) : 0 \le k \le 9\}$라 합시다. $\alpha = u(0)$과 $\beta = u(4\pi/5)$는 단순계를 이룹니다. 두 벡터가 이루는 각은 $4\pi/5$입니다. 양근은 $u(0), u(\pi/5), \dots, u(4\pi/5)$의 다섯 개이고, $\gamma = 2\cos(\pi/5)$로 두면 차례로
$$
\begin{aligned}
&\alpha, \quad \gamma\alpha + \beta, \quad \gamma\alpha + \gamma\beta, \\
&\alpha + \gamma\beta, \quad \beta
\end{aligned}
$$
입니다. $\gamma$는 황금비 $(1 + \sqrt{5})/2$입니다. 계수가 정수가 아니므로 이것은 밑의 이야기가 아닙니다. $\gamma\alpha + \beta$는 다른 두 양근의 합도 아닙니다.
:::

:::counterexample[계수의 부호가 섞이는 기저]
같은 $\Phi$에서 $u(0)$과 $u(\pi/5)$는 $\mathbb{R}^2$의 기저이지만 단순계가 아닙니다. 두 벡터의 내적 $\cos(\pi/5)$가 양수이므로 (1)의 (iii)에 어긋납니다. 실제로 $u(2\pi/5) = \gamma u(\pi/5) - u(0)$에서 계수의 부호가 섞입니다.
:::

:::counterexample[근과 수직인 벡터로 가를 때]
$t$가 $\Phi$-정칙이 아니면 $\Phi^+(t)$는 근의 반이 아닙니다. $\Phi = \{\pm e_1, \pm e_2\}$에서 $t = e_1$이면 $\langle t, \alpha \rangle > 0$인 근은 $e_1$ 하나뿐이고, $e_2$와 $-e_2$는 어느 쪽에도 들지 않습니다.
:::

## 확인 질문

:::check[반사 근계의 단순계가 셋 이상의 원소를 가지면 두 개씩 모두 직교할 수도 있을까요?]
있습니다. $\mathbb{R}^3$의 $\{\pm e_1, \pm e_2, \pm e_3\}$에서 $\{e_1, e_2, e_3\}$은 단순계입니다. (1)의 (iii)은 내적이 $0$ 이하라고만 하므로 $0$도 됩니다.
:::

:::check[Φ 가 공집합이면 단순계는 무엇일까요?]
$\emptyset$ 하나뿐입니다. 공집합은 일차독립이고 조건 (ii)는 살펴볼 근이 없습니다. 모든 $t \in E$가 $\Phi$-정칙이고 $\Phi^+(t) = \emptyset$입니다. 계수가 $0$이라는 (1)의 (ii)와도 맞습니다.
:::
