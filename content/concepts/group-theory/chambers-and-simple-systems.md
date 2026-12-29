---
title: 방과 단순계
title_en: Chambers and Simple Systems
aliases: [유한 반사군의 방, 방에 단순 추이적으로 작용한다, 단순계의 개수, chambers of a reflection group, simply transitive action on chambers, number of simple systems]
kind: theorem
field: group-theory
msc: ["20F55", "51F15"]
level: undergrad
summary: "반사 근계의 단순계와 방은 하나씩 짝지어지고, 정칙인 벡터는 저마다 꼭 하나의 방에 든다. 유한 반사군은 단순계와 방에 단순 추이적으로 작용하므로 방의 개수가 군의 위수이다. 가장 긴 원소는 방을 원점의 맞은편 방으로 보낸다."
requires: [reflection-root-system, finite-reflection-group, simple-system-of-a-reflection-root-system, simple-reflections-generate-a-reflection-group, coxeter-presentation-of-a-finite-reflection-group, closed-chamber-is-a-fundamental-domain, longest-element-of-a-coxeter-group, coxeter-system, root-system, inner-product-space, orthogonal-map, injective-surjective-bijective, finite-set, number-of-elements-is-unique]
proof: full
sources:
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "1.1절, p.3; 2.2절, p.17; 2.3절, Weak(W) 의 기하적 해석을 말하는 문단, p.20"
    checked: original
    note: "출처는 거울의 합집합의 여집합의 연결 성분을 방이라 하고, 이 항목은 단순계로 방을 정한다. 출처는 군이 방에 단순 추이적으로 작용한다는 것(p.3), 방의 안쪽 점의 궤도가 방마다 한 점씩 |W| 개라는 것(p.20), 단순계와 양근의 집합이 서로를 정한다는 것(p.17)을 증명 없이 적는다. 이것이 (1)과 (3)에 해당한다."
  - ref: geck-malle-reflection-groups
    loc: "2.11 Root systems, p.16"
    checked: original
    note: "출처는 단순계가 늘 있고 두 단순계가 군의 원소로 서로 옮겨진다는 것을 알려진 사실로 적는다. (3)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 경계의 경우를 다시 따졌다. 자기 검토에서 계수가 2 인 근계만의 진술을 아무 계수에 인용한 곳, 출처의 절 번호, 근거 없이 쓴 판정법을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$E$는 유한차원 실내적공간, $\Phi$는 $E$ 안의 [[reflection-root-system|반사 근계]]이고 $W = W(\Phi)$는 [[finite-reflection-group|유한 반사군]]의 것이다. 단순계, $\Phi^+_\Delta$, $\Phi$-정칙, $\Phi^+(t)$는 [[simple-system-of-a-reflection-root-system|단순계와 양근]]의 것이고, 단순계 $\Delta$의 방 $C_\Delta$와 닫힌 방 $\overline{C}_\Delta$는 [[closed-chamber-is-a-fundamental-domain|닫힌 방과 안정자]]의 것이다. $X \subseteq E$이면 $-X = \{-x : x \in X\}$이다. $E$의 부분집합이 $\Phi$의 **방**인 것은 정확히 어떤 단순계 $\Delta$의 방 $C_\Delta$일 때이다.

다음이 성립한다. $\Delta$, $\Delta'$은 $\Phi$의 단순계이다.

1. (**단순계와 방**) $C_\Delta$는 공집합이 아니고, 그 원소는 모두 $\Phi$-정칙이며
   $$
   \begin{aligned}
   C_\Delta = \{&x \in E : \\
   &\text{모든 } \beta \in \Phi^+_\Delta \text{에서} \\
   &\langle x, \beta \rangle > 0\}
   \end{aligned}
   $$
   이다. $C_\Delta = C_{\Delta'}$이면 $\Delta = \Delta'$이다. $\Phi$-정칙인 벡터는 저마다 정확히 하나의 방에 속한다.
2. (같은 방에 있을 조건) $t$, $t'$이 $\Phi$-정칙이면, 둘이 같은 방에 속하는 것은 정확히 모든 $\beta \in \Phi$에서 $\langle t, \beta \rangle$와 $\langle t', \beta \rangle$의 부호가 같을 때이다.
3. (**단순 추이성**) $w \in W$이면 $w(\Delta)$는 단순계이고 $w(C_\Delta) = C_{w(\Delta)}$, $w(\overline{C}_\Delta) = \overline{C}_{w(\Delta)}$이다. $w(\Delta) = \Delta'$인 $w \in W$가 정확히 하나 있고, $w(C_\Delta) = C_{\Delta'}$인 $w \in W$도 정확히 하나 있다. 따라서 $\Phi$의 단순계의 개수와 방의 개수는 모두 $|W|$이다.
4. (정칙인 벡터는 움직인다) $t$가 $\Phi$-정칙이고 $w \in W$, $w(t) = t$이면 $w = 1$이다.
5. (맞은편 방) $w_0$을 $\Delta$의 단순 반사들에 관한 콕세터 계 $W$의 [[longest-element-of-a-coxeter-group|가장 긴 원소]]라 하자. $-\Delta$는 단순계이고 $w_0(\Delta) = -\Delta$이며 $w_0(C_\Delta) = -C_\Delta = C_{-\Delta}$이다.
:::

:::english
$E$ is a finite-dimensional real inner product space, $\Phi$ is a reflection root system in $E$ and $W = W(\Phi)$. Simple systems, $\Phi^+_\Delta$, $\Phi$-regular vectors, $\Phi^+(t)$, the chamber $C_\Delta$ and the closed chamber $\overline{C}_\Delta$ of a simple system $\Delta$ are as in their entries. For $X \subseteq E$ we write $-X = \{-x : x \in X\}$. A subset of $E$ is a **chamber** of $\Phi$ if and only if it is the chamber $C_\Delta$ of some simple system $\Delta$.

The following hold for simple systems $\Delta$, $\Delta'$ of $\Phi$.

(1) (**Simple systems and chambers**) $C_\Delta$ is not empty, all its elements are $\Phi$-regular, and $C_\Delta = \{x \in E : \langle x, \beta \rangle > 0 \text{ for all } \beta \in \Phi^+_\Delta\}$. If $C_\Delta = C_{\Delta'}$ then $\Delta = \Delta'$. Every $\Phi$-regular vector belongs to exactly one chamber.

(2) (When two vectors are in the same chamber) If $t$ and $t'$ are $\Phi$-regular, they belong to the same chamber if and only if $\langle t, \beta \rangle$ and $\langle t', \beta \rangle$ have the same sign for all $\beta \in \Phi$.

(3) (**Simple transitivity**) If $w \in W$ then $w(\Delta)$ is a simple system, $w(C_\Delta) = C_{w(\Delta)}$ and $w(\overline{C}_\Delta) = \overline{C}_{w(\Delta)}$. There is exactly one $w \in W$ with $w(\Delta) = \Delta'$, and exactly one $w \in W$ with $w(C_\Delta) = C_{\Delta'}$. Hence the number of simple systems of $\Phi$ and the number of chambers are both $|W|$.

(4) (Regular vectors are moved) If $t$ is $\Phi$-regular, $w \in W$ and $w(t) = t$, then $w = 1$.

(5) (The opposite chamber) Let $w_0$ be the longest element of $W$ as a Coxeter system with the simple reflections of $\Delta$. Then $-\Delta$ is a simple system, $w_0(\Delta) = -\Delta$ and $w_0(C_\Delta) = -C_\Delta = C_{-\Delta}$.
:::

## 직관

거울을 모두 세워 놓으면 공간이 여러 조각으로 잘립니다. 피자를 가운데를 지나는 칼질 몇 번으로 자른 것과 같습니다. 조각의 안쪽에 있는 점은 어느 거울 위에도 있지 않으므로 거울마다 어느 쪽에 있는지가 정해집니다. 이 정보가 같은 점들이 한 조각이고, 조각 하나가 방 하나입니다. (2)가 이 말입니다.

단순계는 방의 벽을 적은 목록입니다. 방 하나를 고르면 그 방을 두르는 거울들이 정해지고, 방 쪽을 향하게 수직인 벡터를 세우면 단순계가 됩니다. 나머지 거울은 방에서 보면 벽 뒤에 있어서, 벽만 지키면 저절로 같은 쪽에 있게 됩니다.

군의 원소는 방을 방으로 옮깁니다. (3)은 기준이 되는 방 하나를 정해 두면 군의 원소와 방이 하나씩 짝지어진다고 말합니다. 군의 위수를 세고 싶으면 조각을 세면 됩니다. 만화경을 들여다볼 때 보이는 쐐기꼴 칸의 수가 바로 군의 위수입니다.

## 증명

:::idea
단순계와 양근에 관한 앞의 결과를 방의 말로 옮깁니다. 정칙인 벡터 $t$가 정하는 양근의 집합 $\Phi^+(t)$가 방과 단순계를 이어 줍니다. 단순 추이성에서 새로 쓰는 것은 양근의 집합을 그대로 두는 원소가 $1$뿐이라는 것입니다.
:::

:::hint
$x \in C_\Delta$이면 $\Phi^+(x)$는 무엇인가요? $x$가 $C_\Delta$와 $C_{\Delta'}$에 모두 속하면 $\Phi^+_\Delta$와 $\Phi^+_{\Delta'}$은 어떤 관계인가요?
:::

:::proof
**(1)** 단순계와 양근의 (3)에 의해 $C_\Delta$는 공집합이 아니고, 그 원소 $x$는 모두 $\Phi$-정칙이며 $\Phi^+(x) = \Phi^+_\Delta$이다. 따라서 $x \in C_\Delta$이면 모든 $\beta \in \Phi^+_\Delta$에서 $\langle x, \beta \rangle > 0$이고, $\Delta \subseteq \Phi^+_\Delta$이므로 거꾸로도 성립한다. $x \in C_\Delta \cap C_{\Delta'}$이면 $\Phi^+_\Delta = \Phi^+(x) = \Phi^+_{\Delta'}$이므로 $\Delta = \Delta'$이다(단순계와 양근의 (2)). 이것이 둘째 문장이고, 정칙인 벡터가 속하는 방이 하나를 넘지 않는다는 것이기도 하다. $t$가 $\Phi$-정칙이면 $\Phi^+_\Delta = \Phi^+(t)$인 단순계 $\Delta$가 있고(단순계와 양근의 (2)) $t \in C_\Delta$이다.

**(2)** (1)에 의해 $t \in C_\Delta$인 것은 정확히 $\Phi^+(t) = \Phi^+_\Delta$일 때이다. 따라서 $t$와 $t'$이 같은 방에 속하는 것은 정확히 $\Phi^+(t) = \Phi^+(t')$일 때이다. 두 벡터가 정칙이므로 이것은 모든 $\beta \in \Phi$에서 부호가 같다는 말이다.

**(3)** $w(\Delta)$가 단순계라는 것은 단순계와 양근의 (5)이다. $w$가 직교사상이고 전단사이므로 $\langle w(x), w(\alpha) \rangle = \langle x, \alpha \rangle$에서 두 등식이 나온다. $w(\Delta) = \Delta'$인 $w \in W$가 있다는 것은 [[simple-reflections-generate-a-reflection-group|단순 반사가 생성하는 반사군]]의 (5)이다. $w(\Delta) = w'(\Delta)$이고 $z = w^{-1}w'$이라 하면 $z(\Delta) = \Delta$이고, 단순계와 양근의 (5)에 의해 $z(\Phi^+_\Delta) = \Phi^+_{z(\Delta)} = \Phi^+_\Delta$이다. [[coxeter-presentation-of-a-finite-reflection-group|유한 반사군의 콕세터 표시]]의 (3)에 의해 $z = 1$이므로 $w = w'$이다. $w(C_\Delta) = C_{w(\Delta)}$이므로 (1)에 의해 $w(C_\Delta) = C_{\Delta'}$인 것은 정확히 $w(\Delta) = \Delta'$일 때이다. 따라서 $w$를 $w(\Delta)$로 보내는 함수는 $W$에서 단순계 전체의 집합으로의 전단사이고, (1)에 의해 단순계 전체와 방 전체도 전단사로 대응한다.

**(4)** (1)에 의해 $t$는 어떤 방 $C_\Delta$에 속한다. $t = w(t)$는 $w(C_\Delta) = C_{w(\Delta)}$에도 속하므로 (1)에 의해 $w(\Delta) = \Delta$이고, (3)에 의해 $w = 1$이다.

**(5)** $\Phi$의 원소를 $\Delta$의 일차결합으로 쓰고 계수의 부호를 바꾸면 $-\Delta$의 일차결합이 되므로 $-\Delta$는 단순계이다. $\langle x, -\alpha \rangle = \langle -x, \alpha \rangle$이므로 $C_{-\Delta} = -C_\Delta$이다. 유한 반사군의 콕세터 표시의 (2)의 $\iota$로 콕세터 군의 가장 긴 원소의 (4)를 옮기면, $i$마다 $w_0(\hat{\alpha}_i) = -\hat{\alpha}_j$인 $j$가 있다. 곧 $w_0(\alpha_i)$는 $-\alpha_j$의 양의 배수인 근이므로 $-\alpha_j$이다(반사 근계의 조건 (ii)). $w_0$은 단사이므로 $w_0(\Delta) = -\Delta$이고, (3)에 의해 $w_0(C_\Delta) = C_{-\Delta}$이다.
:::

## 예시와 반례

:::example[평면의 방]
원점을 중심으로 하는 정$2m$각형($m \ge 2$)의 꼭짓점 전체를 $\Phi$라 하면 거울은 원점을 지나는 직선 $m$개이고, 이웃한 두 직선이 이루는 각은 $\pi/m$입니다. 방은 각이 $\pi/m$인 쐐기 $2m$개입니다. $|W| = 2m$과 맞습니다.
:::

:::example[좌표의 순서로 나뉜 방]
$\Phi = \{e_i - e_j : i \ne j\} \subseteq \mathbb{R}^3$이면 $x$가 정칙인 것은 정확히 세 좌표가 서로 다를 때입니다. 방은 좌표의 크기 순서로 나뉘므로 $3! = 6$개입니다. $x_1 > x_2 > x_3$인 방의 맞은편은 $x_1 < x_2 < x_3$인 방이고, 가장 긴 원소는 첫째와 셋째 좌표를 바꿉니다.
:::

:::counterexample[맞은편 방으로 가도 맞은편 점은 아니다]
(5)는 방 전체에 관한 말입니다. 앞의 예에서 $x = (5, 1, 0)$이면 $w_0(x) = (0, 1, 5)$이고 $-x = (-5, -1, 0)$입니다. 둘은 같은 방 $x_1 < x_2 < x_3$에 있지만 다른 점입니다.
:::

:::counterexample[근 대신 단순근만으로 부호를 견주면]
(2)에서 $\beta$를 모두 살펴야 합니다. $x_1$, $x_2$, $x_3$의 순서로 나뉜 방에서 $\alpha_1 = e_1 - e_2$, $\alpha_2 = e_2 - e_3$이라 합시다. $t = (2, 0, 1)$과 $t' = (1, 0, 2)$는 $\alpha_1$과의 내적이 모두 양수, $\alpha_2$와의 내적이 모두 음수이지만, $e_1 - e_3$과의 내적은 부호가 다르므로 다른 방에 있습니다.
:::

## 확인 질문

:::check[$\Phi = \emptyset$이면 방은 몇 개인가?]
하나입니다. 단순계는 $\emptyset$뿐이고 그 방은 $E$ 전체입니다. $W = \{1\}$이므로 개수가 맞습니다.
:::

:::check[$\mathbb{R}^3$에서 $\pm e_i \pm e_j$($i < j$)와 $\pm e_i$로 된 반사 근계의 방은 몇 개인가?]
$48$개입니다. 좌표를 바꾸고 부호를 바꾸는 군의 원소가 $2^3 \cdot 3! = 48$개이기 때문입니다. 정칙인 벡터는 세 좌표의 절댓값이 서로 다르고 $0$이 아닌 것이므로, 절댓값의 순서 $6$가지와 부호 $8$가지로 직접 세어도 됩니다.
:::
