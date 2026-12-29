---
title: 콕세터 군의 근
title_en: Roots of a Coxeter Group
aliases: [콕세터 군의 근계, 콕세터 행렬의 근의 집합, 콕세터 군의 양근, 근의 반사, root system of a Coxeter group, positive root, negative root, reflection in a root]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "콕세터 군이 단순근을 보낸 벡터 전체를 근이라 한다. 근은 계수가 모두 0 이상인 양근과 모두 0 이하인 음근으로 나뉘고, 단순근의 반사가 음근으로 보내는 양근은 그 단순근 하나뿐이다. 근마다 군의 원소인 반사가 하나씩 있고, 근이 유한 개인 것은 군이 유한한 것과 같다."
requires: [set, set-operations, cartesian-product, function, inverse-function, injective-surjective-bijective, finite-set, image-of-finite-set, order-of-symmetric-group, real-number-arithmetic, order-properties-of-reals, group, group-homomorphism, group-action, symmetric-group, basis-over-a-field, bilinear-map-over-a-field, general-linear-group-of-a-vector-space, coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix, geometric-representation-is-faithful]
proof: full
sources:
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.2 Root Systems, Lemma 2.2.1, p.16–17; Theorem 2.2.2, p.18"
    checked: original
    note: "출처는 유한 콕세터 계에서 근의 집합을 같은 식으로 정하고, 근의 반사가 생성원의 켤레라는 것(Lemma 2.2.1)을 증명하며, 단순근이 단순계라는 것(Theorem 2.2.2)은 다른 책으로 미룬다. 이 항목은 군이 무한해도 되는 경우를 다루고, 부호가 섞이지 않는다는 것은 기하 표현의 충실성을 증명하며 얻은 것을 쓴다. (5)는 켤레의 값을 식으로 바로 셈한다. 출처는 근을 음의 것으로 보내고 근에 수직인 벡터를 고정한다는 것으로 보인다. 근이 모두 단위벡터라는 것도 적혀 있다."
  - ref: geck-malle-reflection-groups
    loc: "2.11. Root systems, p.16; 2.15, (b), p.19"
    checked: original
    note: "2.11 은 유한 콕세터 계에서 같은 식으로 근계를 정하고 단순근이 단순계라고 적으며 다른 책을 가리킨다. 2.15 는 군이 무한할 수 있는 경우에도 근을 같은 식으로 정하고, 군이 유한한 것과 근이 유한 개인 것이 같다고 적는다. 뒤의 것이 (4)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 기하 표현과 충실성의 증명을 줄마다 다시 따지고 작은 군에서 부호와 길이를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], $V$, 단순근 $\alpha_i$, 쌍선형 형식 $B$, 기하 표현 $\sigma$는 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 것이고, 벡터의 계수는 [[geometric-representation-is-faithful|기하 표현은 충실하다]]의 것이다. $n$은 $0$ 이상인 정수이고 $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬 $M$의 콕세터 계이다. 이 항목부터 $w \in W$와 $v \in V$에 대하여 $\sigma(w)v$를 $wv$로 줄여 쓴다.

**근.** 집합
$$
\begin{aligned}
\Phi(M) = \{w\alpha_i :{} &w \in W, \\
&1 \le i \le n\}
\end{aligned}
$$
의 원소를 $M$의 **근**(root)이라 한다. 이 집합은 $M$만으로 정해지고 콕세터 계를 고르는 것과 상관없다. 계수가 모두 $0$ 이상인 근을 **양근**(positive root), 모두 $0$ 이하인 근을 **음근**(negative root)이라 하고, 그 전체의 집합을 $\Phi^+$, $\Phi^-$로 쓴다. $M$이 분명하면 $\Phi(M)$을 $\Phi$로 줄여 쓴다.

다음이 성립한다. $w \in W$이고 $1 \le i \le n$이다.

1. (양근과 음근) $\Phi = \Phi^+ \cup \Phi^-$이고 $\Phi^+ \cap \Phi^- = \emptyset$이다. $\Phi^- = \{-\beta : \beta \in \Phi^+\}$이고 $\alpha_i \in \Phi^+$이다. $\{w\beta : \beta \in \Phi\} = \Phi$이다.
2. (단위벡터) 모든 $\beta \in \Phi$에서 $B(\beta, \beta) = 1$이다. $\beta \in \Phi$이고 $c$가 실수일 때 $c\beta \in \Phi$인 것은 정확히 $c \in \{1, -1\}$일 때이다.
3. (**단순근의 반사**) $s_i\alpha_i = -\alpha_i$이고, $\beta$에서의 값이 $s_i\beta$인 함수는 $\Phi^+ - \{\alpha_i\}$에서 $\Phi^+ - \{\alpha_i\}$로의 전단사이다. 따라서 $s_i$가 음근으로 보내는 양근은 $\alpha_i$ 하나뿐이다.
4. (유한성) $(w, \beta)$에서의 값이 $w\beta$인 $W$의 $\Phi$ 위의 작용에서, 모든 $\beta \in \Phi$를 고정하는 $w$는 $1$뿐이다. $\Phi$가 유한집합인 것은 정확히 $W$가 유한군일 때이다.
5. (근의 반사) $\beta \in \Phi$이면 모든 $v \in V$에서
   $$
   s_\beta v = v - 2B(\beta, v)\beta
   $$
   인 $s_\beta \in W$가 정확히 하나 있다. $\beta = w\alpha_i$이면 $s_\beta = ws_iw^{-1}$이다. 특히 $s_{\alpha_i} = s_i$이다. 또 모든 $\beta \in \Phi$에서 $s_{-\beta} = s_\beta$, $s_\beta\beta = -\beta$, $s_\beta^2 = 1$이고 $ws_\beta w^{-1} = s_{w\beta}$이다.
:::

:::english
Coxeter systems, $V$, the simple roots $\alpha_i$, the bilinear form $B$, the geometric representation $\sigma$ and the coefficients of a vector are as in their entries. $n$ is an integer with $n \ge 0$ and $(W; s_1, \dots, s_n)$ is a Coxeter system of a Coxeter matrix $M$ of size $n$. From this entry on we write $wv$ for $\sigma(w)v$ with $w \in W$ and $v \in V$.

**Roots.** The elements of the set $\Phi(M) = \{w\alpha_i : w \in W, 1 \le i \le n\}$ are called the **roots** of $M$. This set is determined by $M$ alone and does not depend on the choice of the Coxeter system. A root whose coefficients are all $\ge 0$ is a **positive root**, and one whose coefficients are all $\le 0$ is a **negative root**; the sets of these are $\Phi^+$ and $\Phi^-$. If $M$ is clear we write $\Phi$ for $\Phi(M)$.

The following hold, for $w \in W$ and $1 \le i \le n$.

(1) (Positive and negative roots) $\Phi = \Phi^+ \cup \Phi^-$ and $\Phi^+ \cap \Phi^- = \emptyset$. We have $\Phi^- = \{-\beta : \beta \in \Phi^+\}$ and $\alpha_i \in \Phi^+$. Also $\{w\beta : \beta \in \Phi\} = \Phi$.

(2) (Unit vectors) $B(\beta, \beta) = 1$ for all $\beta \in \Phi$. For $\beta \in \Phi$ and a real number $c$, we have $c\beta \in \Phi$ if and only if $c \in \{1, -1\}$.

(3) (**Reflections in simple roots**) $s_i\alpha_i = -\alpha_i$, and the function sending $\beta$ to $s_i\beta$ is a bijection from $\Phi^+ - \{\alpha_i\}$ to $\Phi^+ - \{\alpha_i\}$. Hence $\alpha_i$ is the only positive root sent to a negative root by $s_i$.

(4) (Finiteness) In the action of $W$ on $\Phi$ with value $w\beta$ at $(w, \beta)$, the only $w$ fixing every $\beta \in \Phi$ is $1$. $\Phi$ is a finite set if and only if $W$ is a finite group.

(5) (Reflections in roots) If $\beta \in \Phi$, there is exactly one $s_\beta \in W$ with $s_\beta v = v - 2B(\beta, v)\beta$ for all $v \in V$. If $\beta = w\alpha_i$ then $s_\beta = ws_iw^{-1}$. In particular $s_{\alpha_i} = s_i$. Moreover, for all $\beta \in \Phi$, $s_{-\beta} = s_\beta$, $s_\beta\beta = -\beta$, $s_\beta^2 = 1$ and $ws_\beta w^{-1} = s_{w\beta}$.
:::

## 직관

거울을 여러 장 세우면 거울도 다른 거울에 비칩니다. 만화경을 들여다보면 처음 세운 거울뿐 아니라 거울에 비친 거울까지 보이고, 비친 거울도 거울 노릇을 합니다. 근은 이렇게 생기는 거울마다 그것에 수직인 벡터를 두 개씩 모은 것입니다. (5)는 근마다 그 거울에 비추는 움직임이 군 안에 있다는 것입니다. 군에서는 생성원의 켤레 $ws_iw^{-1}$로 나타납니다.

근의 계수의 부호는 처음 방이 그 거울의 어느 쪽에 있는지를 적은 것입니다. 거울은 방을 가로지르지 않으므로 부호가 섞이지 않습니다. $s_i$는 자기 거울에 대한 방향만 뒤집고, 나머지 양근끼리는 자리만 바꿉니다. 이것이 (3)입니다.

강의 "리 대수와 근계"의 근계와 닮았지만 조심할 점이 셋 있습니다. 근이 무한히 많을 수 있고, $B$가 내적이 아닐 수 있고, 계수가 정수가 아닐 수 있습니다. 그래서 "계수의 합이 줄어드니 언젠가 끝난다"는 논법을 그대로 쓸 수 없습니다.

## 증명

:::idea
부호가 섞이지 않는다는 것은 기하 표현이 충실하다는 항목에서 이미 얻었습니다. (3)에서는 $s_i$가 $\alpha_i$의 계수 하나만 바꾼다는 것을 보면 됩니다. $\alpha_i$가 아닌 양근에는 다른 단순근의 양의 계수가 있고 그것은 그대로 남습니다.
:::

:::hint
$\beta$가 양근이고 $\beta \ne \alpha_i$이면 $k \ne i$인 어떤 $\alpha_k$의 계수가 양수입니다. 아니라면 $\beta$는 $\alpha_i$의 실수배인데 (2)는 무엇을 말하나요?
:::

:::hint
(4)에서 $\Phi$는 기저 $\alpha_1, \dots, \alpha_n$을 포함합니다. 근을 모두 고정하는 원소는 $V$ 전체를 고정합니다.
:::

:::proof
$(W'; s'_1, \dots, s'_n)$도 $M$의 콕세터 계이고 $\sigma'$이 그 기하 표현이면, $s_i$를 $s'_i$로 보내는 동형사상 $\varphi : W \to W'$이 있고(콕세터 계의 (4)) $\sigma' \circ \varphi$는 $s_i$를 $\sigma_i$로 보내므로 기하 표현의 유일성에 의해 $\sigma' \circ \varphi = \sigma$이다. 따라서 두 계에서 만든 근의 집합은 같고, $\Phi(M)$은 $M$만으로 정해진다. $n = 0$이면 $\Phi = \emptyset$이고 $W = \{1\}$이므로 모든 주장이 성립한다. $n \ge 1$이라 하자.

**(1)** 기하 표현은 충실하다의 (2)에 의해 $w\alpha_i$의 계수는 모두 $0$ 이상이거나 모두 $0$ 이하이다. $w\alpha_i \ne 0$이므로 둘 다일 수는 없다. $-w\alpha_i = w(s_i\alpha_i) = (ws_i)\alpha_i$이므로 $\beta \in \Phi$이면 $-\beta \in \Phi$이고, 부호가 바뀌므로 $\Phi^-$는 $\Phi^+$의 원소에 $-1$을 곱한 것 전체이다. $\alpha_i = 1\alpha_i$이고 계수는 $0$과 $1$이다. $w(w'\alpha_i) = (ww')\alpha_i$이므로 $w$는 $\Phi$를 $\Phi$ 안으로 보내고, $w^{-1}$도 그러하므로 $\beta = w(w^{-1}\beta)$에 의해 상은 $\Phi$ 전체이다.

**(2)** 기하 표현은 $B$를 지키므로 $B(w\alpha_i, w\alpha_i) = B(\alpha_i, \alpha_i) = 1$이다. $c\beta \in \Phi$이면 $1 = B(c\beta, c\beta) = c^2$이므로 $c \in \{1, -1\}$이고, 거꾸로는 (1)이다.

**(3)** $s_i\alpha_i = \sigma_i(\alpha_i) = -\alpha_i$이다. $\beta \in \Phi^+$이고 $\beta \ne \alpha_i$라 하자. $k \ne i$이고 $\alpha_k$의 계수가 양수인 $k$가 있다. 없다면 $\beta = c\alpha_i$이고 $c \ge 0$인데, (2)에 의해 $c = 1$이 되어 $\beta \ne \alpha_i$에 어긋난다. $s_i\beta = \beta - 2B(\alpha_i, \beta)\alpha_i$에서 $\alpha_k$의 계수는 $\beta$에서와 같으므로 양수이다. $s_i\beta \in \Phi$이므로 (1)에 의해 $s_i\beta \in \Phi^+$이고, $\alpha_k$의 계수가 $0$이 아니므로 $s_i\beta \ne \alpha_i$이다. 따라서 이 함수의 값은 $\Phi^+ - \{\alpha_i\}$에 속하고, $s_i^2 = 1$이므로 이 함수는 자기 자신의 역함수이다. 곧 전단사이다.

**(4)** (1)에 의해 $\Phi$ 위의 작용이다. 모든 $\beta \in \Phi$를 고정하는 $w$는 모든 $\alpha_i$를 고정하므로 기하 표현은 충실하다의 (1)에 의해 $w = 1$이다. $W$가 유한하면 $\Phi$는 유한집합 $W \times \{1, \dots, n\}$의 상이므로 유한하다. $\Phi$가 유한하면 작용이 정하는 준동형 $W \to S_\Phi$가 단사이고([[group-action|군의 작용]]의 (6)) $S_\Phi$는 유한군이므로([[order-of-symmetric-group|대칭군의 위수]]) $W$도 유한하다.

**(5)** $\beta = w\alpha_i$라 하자. $v \in V$에서
$$
\begin{aligned}
&ws_iw^{-1}v \\
&\quad = w\bigl(w^{-1}v - 2B(\alpha_i, w^{-1}v)\alpha_i\bigr) \\
&\quad = v - 2B(\alpha_i, w^{-1}v)\,w\alpha_i \\
&\quad = v - 2B(\beta, v)\beta
\end{aligned}
$$
이다. 마지막 등호에서 $B(\alpha_i, w^{-1}v) = B(w\alpha_i, v)$를 썼다. 그래서 $ws_iw^{-1}$이 바라는 원소이고, $\sigma$가 단사이므로 이런 원소는 하나뿐이다. 특히 $w$와 $i$를 달리 골라 $\beta$를 써도 $ws_iw^{-1}$은 같다. $w = 1$로 두면 $s_{\alpha_i} = s_i$이다. 식에서 $\beta$를 $-\beta$로 바꾸어도 값이 같으므로 $s_{-\beta} = s_\beta$이다. $B(\beta, \beta) = 1$이므로 $s_\beta\beta = -\beta$이고, $(ws_iw^{-1})^2 = 1$이다. 끝으로 $w$를 $W$의 임의의 원소라 하고 $\beta = w'\alpha_i$이면 $ww'\alpha_i = w\beta$이므로 $ws_\beta w^{-1} = (ww')s_i(ww')^{-1} = s_{w\beta}$이다.
:::

## 예시와 반례

:::example[근이 여섯 개인 경우]
$n = 2$, $m(1, 2) = 3$이면 $s_1\alpha_2 = s_2\alpha_1 = \alpha_1 + \alpha_2$이고, $s_1$과 $s_2$는 $\alpha_1$, $\alpha_2$, $\alpha_1 + \alpha_2$와 이들에 $-1$을 곱한 것으로 이루어진 집합을 자기 자신으로 보냅니다. 단순근에서 시작해 이 밖으로 나가지 않고 이 여섯은 모두 근이므로, 이것이 $\Phi$입니다. $s_1$은 $\alpha_1$을 $-\alpha_1$로 보내고 나머지 두 양근을 맞바꿉니다. $\beta = \alpha_1 + \alpha_2 = s_1\alpha_2$의 반사는 $s_\beta = s_1 s_2 s_1$이고, $\beta = s_2\alpha_1$로 쓰면 $s_\beta = s_2 s_1 s_2$입니다. 두 식이 같은 원소라는 것이 땋임 관계입니다.
:::

:::example[정수가 아닌 계수]
$n = 2$, $m(1, 2) = 4$이면 양근은 $\alpha_1$, $\alpha_2$, $\alpha_1 + \sqrt{2}\,\alpha_2$, $\sqrt{2}\,\alpha_1 + \alpha_2$의 넷입니다. $s_1$은 $\alpha_2$와 $\sqrt{2}\,\alpha_1 + \alpha_2$를 맞바꾸고, $\alpha_1 + \sqrt{2}\,\alpha_2$는 $B(\alpha_1, \alpha_1 + \sqrt{2}\,\alpha_2) = 1 - 1 = 0$이므로 그대로 둡니다. 근은 모두 $8$개이고 군의 원소도 $8$개입니다.
:::

:::counterexample[생성원 두 개의 곱]
(3)은 생성원 하나에 관한 것입니다. $m(1, 2) = 3$에서 $w = s_1 s_2$는 $\alpha_2$를 $s_1(-\alpha_2) = -(\alpha_1 + \alpha_2)$로, $\alpha_1 + \alpha_2$를 $s_1\alpha_1 = -\alpha_1$로, $\alpha_1$을 $s_1(\alpha_1 + \alpha_2) = \alpha_2$로 보냅니다. 음근이 된 양근이 둘입니다.
:::

## 확인 질문

:::check[$i \ne j$일 때 $\alpha_i - \alpha_j$는 근일 수 있는가?]
없습니다. 계수가 $1$과 $-1$이어서 부호가 섞이므로 (1)에 어긋납니다. $B(\alpha_i - \alpha_j, \alpha_i - \alpha_j) = 2 - 2B(\alpha_i, \alpha_j) \ge 2$이므로 (2)에도 어긋납니다.
:::

:::check[$m(i, j) = 2$이면 $s_i\alpha_j$와 $s_j s_i s_j$는 무엇인가?]
$B(\alpha_i, \alpha_j) = 0$이므로 $s_i\alpha_j = \alpha_j$이고 $s_j\alpha_i = \alpha_i$입니다. (5)에 의해 $s_j s_i s_j = s_{s_j\alpha_i} = s_{\alpha_i} = s_i$입니다. 두 생성원이 교환한다는 말입니다.
:::
