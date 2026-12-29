---
title: 표준 매개 부분군
title_en: Standard Parabolic Subgroups
aliases: [매개 부분군, 콕세터 군의 표준 부분군, 생성원 일부가 생성하는 부분군, standard parabolic subgroup, parabolic subgroup of a Coxeter group, special subgroup]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "콕세터 군의 생성원 일부가 생성하는 부분군은 그 생성원들로 다시 콕세터 계이다. 이 부분군의 원소인지는 가장 짧은 낱말의 글자만 보고 알 수 있고, 부분군 안에서 잰 길이는 전체에서 잰 길이와 같다. 이런 부분군의 교집합은 생성원 집합의 교집합에서 나온다."
requires: [coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix, geometric-representation-is-faithful, root-system-of-a-coxeter-group, length-and-positive-roots, exchange-and-deletion-conditions, matsumoto-theorem, word-length-and-half-planes, subgroup-generated-by-a-subset, linear-map-determined-by-basis, linear-combination-and-span, injective-surjective-bijective, finite-set, set-operations]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "9 Cosets of parabolic subgroups, 9.2–9.4, Proposition 9.5, 9.6, p.39–40"
    checked: original
    note: "(1)은 Proposition 9.5, (2)는 9.3 과 9.6 이다. 출처는 가장 짧은 표현을 골라 거꾸로 가는 준동형을 만들고, 이 항목은 기하 표현이 충실하다는 것으로 단사임을 보인다. (2)의 증명은 출처와 같은 길이다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.6절, Definition 2.6.3 과 그 다음 문단, p.30–31"
    checked: original
    note: "표준 매개 부분군과 매개 부분군의 정의가 같다. 출처는 유한 콕세터 계에서 정의한다. (4)의 기하 표현을 부분공간으로 제한한다는 말은 출처에 증명 없이 적혀 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 경계의 경우를 다시 따졌다. 자기 검토에서 계수가 2 인 근계만의 진술을 아무 계수에 인용한 곳, 출처의 절 번호, 근거 없이 쓴 판정법을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 행렬은 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]], 콕세터 계는 [[coxeter-system|콕세터 계]], $V_M$, 단순근 $\alpha_i$, 쌍선형 형식 $B_M$은 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]], 근의 집합 $\Phi(M)$, $\Phi^+$, $\Phi^-$와 $wv$라는 표기는 [[root-system-of-a-coxeter-group|콕세터 군의 근]]의 것이다. 낱말과 길이 $\operatorname{len}$은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 글자의 집합 $\operatorname{J}(w)$는 [[matsumoto-theorem|마쓰모토 정리]]의 것이다. $n$은 $0$ 이상인 정수이고 $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬 $M$의 콕세터 계이다. $V = V_M$, $B = B_M$, $\Phi = \Phi(M)$으로 쓴다.

**표준 매개 부분군.** $I \subseteq \{1, \dots, n\}$일 때
$$
W_I = \langle \{s_i : i \in I\} \rangle
$$
를 $I$의 **표준 매개 부분군**(standard parabolic subgroup)이라 한다. $i \ne j$이면 $W_{\{i, j\}}$는 [[word-length-and-half-planes|낱말의 길이와 반쪽들]]의 $W_{i,j}$이다. $u \in W$와 $I$로 $uW_Iu^{-1}$ 꼴로 쓸 수 있는 $W$의 부분군을 **매개 부분군**(parabolic subgroup)이라 한다.

$I$의 원소를 커지는 순서로 $i_1 < \cdots < i_k$라 하고, $(p, q)$ 성분이 $m(i_p, i_q)$인 크기가 $k$인 행렬을 $M_I$로 쓴다. 또
$$
\begin{aligned}
V_I &= \operatorname{span}\{\alpha_i : i \in I\}, \\
\Phi_I &= \{v\alpha_i : v \in W_I,\ i \in I\}
\end{aligned}
$$
로 쓴다. $I = \emptyset$이면 $k = 0$, $V_I = \{0\}$, $\Phi_I = \emptyset$이다.

다음이 성립한다. $I$, $K$는 $\{1, \dots, n\}$의 부분집합이다.

1. (**다시 콕세터 계**) $M_I$는 콕세터 행렬이고 $(W_I; s_{i_1}, \dots, s_{i_k})$는 $M_I$의 콕세터 계이다.
2. (**글자와 길이**) $w \in W$에 대하여 $w \in W_I$인 것은 정확히 $\operatorname{J}(w) \subseteq I$일 때이다. $w \in W_I$이면 (1)의 콕세터 계에서 잰 $w$의 길이는 $\operatorname{len}(w)$와 같다.
3. (부분집합과 부분군)
   - (i) $W_\emptyset = \{1\}$이고 $W_{\{1, \dots, n\}} = W$이다. $1 \le i \le n$일 때 $s_i \in W_I$인 것은 정확히 $i \in I$일 때이다.
   - (ii) $W_I \subseteq W_K$인 것은 정확히 $I \subseteq K$일 때이다. 따라서 $W_I = W_K$이면 $I = K$이다.
   - (iii) $W_I \cap W_K = W_{I \cap K}$이고 $\langle W_I \cup W_K \rangle = W_{I \cup K}$이다.
4. (근) $w \in W_I$이고 $v \in V_I$이면 $wv \in V_I$이다. $\Phi_I \subseteq \Phi \cap V_I$이다. 모든 $p$에서 $V_{M_I}$의 $p$번째 단순근을 $\alpha_{i_p}$로 보내는 선형사상 $\theta : V_{M_I} \to V$는 단사이고 상이 $V_I$이며, 모든 $x, y \in V_{M_I}$에서 $B(\theta(x), \theta(y)) = B_{M_I}(x, y)$이다. $\theta$는 $M_I$의 근 전체를 $\Phi_I$로, 양근 전체를 $\Phi_I \cap \Phi^+$로 보낸다. $W_I$가 유한군인 것은 정확히 $\Phi_I$가 유한집합일 때이다.
:::

:::english
Coxeter matrices, Coxeter systems, $V_M$, the simple roots $\alpha_i$, the bilinear form $B_M$, the sets of roots $\Phi(M)$, $\Phi^+$, $\Phi^-$, the notation $wv$, words, the length $\operatorname{len}$ and the set of letters $\operatorname{J}(w)$ are as in their entries. $n$ is an integer with $n \ge 0$ and $(W; s_1, \dots, s_n)$ is a Coxeter system of a Coxeter matrix $M$ of size $n$. We write $V = V_M$, $B = B_M$, $\Phi = \Phi(M)$.

**Standard parabolic subgroups.** For $I \subseteq \{1, \dots, n\}$ the subgroup $W_I = \langle \{s_i : i \in I\} \rangle$ is the **standard parabolic subgroup** of $I$. For $i \ne j$, $W_{\{i, j\}}$ is the group $W_{i,j}$ of the entry on word length and half-planes. A subgroup of $W$ of the form $uW_Iu^{-1}$ with $u \in W$ is a **parabolic subgroup**.

Let $i_1 < \cdots < i_k$ be the elements of $I$ in increasing order and let $M_I$ be the matrix of size $k$ with $(p, q)$ entry $m(i_p, i_q)$. We write $V_I = \operatorname{span}\{\alpha_i : i \in I\}$ and $\Phi_I = \{v\alpha_i : v \in W_I,\ i \in I\}$. If $I = \emptyset$ then $k = 0$, $V_I = \{0\}$ and $\Phi_I = \emptyset$.

The following hold for subsets $I$, $K$ of $\{1, \dots, n\}$.

(1) (**Again a Coxeter system**) $M_I$ is a Coxeter matrix and $(W_I; s_{i_1}, \dots, s_{i_k})$ is a Coxeter system of $M_I$.

(2) (**Letters and length**) For $w \in W$, $w \in W_I$ if and only if $\operatorname{J}(w) \subseteq I$. If $w \in W_I$, the length of $w$ in the Coxeter system of (1) equals $\operatorname{len}(w)$.

(3) (Subsets and subgroups) (i) $W_\emptyset = \{1\}$ and $W_{\{1, \dots, n\}} = W$. For $1 \le i \le n$, $s_i \in W_I$ if and only if $i \in I$. (ii) $W_I \subseteq W_K$ if and only if $I \subseteq K$. Hence $W_I = W_K$ implies $I = K$. (iii) $W_I \cap W_K = W_{I \cap K}$ and $\langle W_I \cup W_K \rangle = W_{I \cup K}$.

(4) (Roots) If $w \in W_I$ and $v \in V_I$ then $wv \in V_I$. $\Phi_I \subseteq \Phi \cap V_I$. The linear map $\theta : V_{M_I} \to V$ sending the $p$-th simple root of $V_{M_I}$ to $\alpha_{i_p}$ for every $p$ is injective with image $V_I$, and $B(\theta(x), \theta(y)) = B_{M_I}(x, y)$ for all $x, y \in V_{M_I}$. It sends the set of roots of $M_I$ onto $\Phi_I$ and the set of positive roots onto $\Phi_I \cap \Phi^+$. $W_I$ is a finite group if and only if $\Phi_I$ is a finite set.
:::

## 직관

여러 사람이 번호표를 들고 한 줄로 서 있고, 이웃한 두 사람만 자리를 바꿀 수 있다고 합시다. 셋째와 넷째 사이에 칸막이를 치면 그 둘을 바꾸는 일은 할 수 없습니다. 그러면 왼쪽 사람들은 왼쪽에서만, 오른쪽 사람들은 오른쪽에서만 섞입니다. 생성원 하나를 치우는 일은 칸막이 하나를 치는 일입니다.

이때 궁금한 것이 둘 있습니다. 하나는 관계입니다. $s_i$($i \in I$)만으로 만든 부분군에는 $I$의 번호끼리의 관계가 물론 성립합니다. 하지만 $I$ 바깥의 생성원을 거쳐야만 나오는 관계가 몰래 더 있을지도 모릅니다. (1)은 그런 것이 없다고 말합니다. 다른 하나는 길이입니다. $I$ 바깥의 글자를 빌려 쓰면 더 짧게 쓸 수 있는 원소가 있을까요? (2)는 없다고 말합니다. 가장 짧은 낱말은 원래 낱말에서 글자를 지우기만 해도 얻어지고, 새 글자를 들여올 일이 없기 때문입니다.

아무 군에서나 이런 일이 일어나는 것은 아닙니다. 보통은 생성원의 일부가 만드는 부분군끼리의 교집합을 알아내는 것도 쉽지 않습니다. 콕세터 군에서는 원소마다 쓰인 글자의 집합이 정해져 있어서, 부분군의 교집합이 글자 집합의 교집합으로 바뀝니다.

## 증명

:::idea
$M_I$로 새로 만든 콕세터 군에서 $W_I$로 가는 준동형은 바로 있습니다. 단사인 것이 문제입니다. $M_I$의 기하 표현이 $M$의 기하 표현을 부분공간 $V_I$에서 본 것임을 확인하면, 충실성에서 따라옵니다. (2)와 (3)은 가장 짧은 낱말의 글자에 관한 앞의 결과를 옮겨 적은 것입니다.
:::

:::hint
$W(M_I)$의 원소 $u$가 $W$에서 $1$이 되었다고 합시다. $u$는 $\alpha_i$($i \in I$)를 어떻게 움직이나요?
:::

:::hint
$W_I$의 원소를 $I$의 글자로만 된 낱말로 쓰고, 그 부분낱말 가운데 가장 짧은 낱말을 고르세요.
:::

:::proof
**(1)과 $\theta$.** 콕세터 행렬의 두 조건은 $M$에서 성립하므로 $M_I$에서도 성립한다. $W' = W(M_I)$, $V' = V_{M_I}$, $B' = B_{M_I}$라 하고 $W'$의 표준 생성원을 $t_1, \dots, t_k$, $V'$의 단순근을 $\alpha'_1, \dots, \alpha'_k$라 하자. 모든 $p$에서 $\theta(\alpha'_p) = \alpha_{i_p}$인 선형사상 $\theta : V' \to V$가 하나 있다([[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (2)). $\alpha_{i_1}, \dots, \alpha_{i_k}$는 일차독립이므로 $\theta$는 단사이고 상은 $V_I$이다. $m(i_p, i_q)$가 $M_I$의 $(p, q)$ 성분이므로 $B(\alpha_{i_p}, \alpha_{i_q}) = B'(\alpha'_p, \alpha'_q)$이고, 두 형식이 쌍선형이므로 모든 $x, y \in V'$에서 $B(\theta(x), \theta(y)) = B'(x, y)$이다.

$s_{i_1}, \dots, s_{i_k}$는 $M_I$의 관계를 지키므로 $f(t_p) = s_{i_p}$인 준동형 $f : W' \to W$가 있고, 그 상은 $W_I$이다(콕세터 계의 (2)와 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (6)). $x \in V'$이면
$$
\begin{aligned}
\theta(t_px) &= \theta(x) - 2B'(\alpha'_p, x)\alpha_{i_p} \\
&= \theta(x) - 2B(\alpha_{i_p}, \theta(x))\alpha_{i_p} \\
&= s_{i_p}\theta(x)
\end{aligned}
$$
이다. $W'$의 원소는 $t_1, \dots, t_k$ 몇 개의 곱이므로 모든 $u \in W'$과 $x \in V'$에서
$$
\theta(ux) = f(u)\theta(x) \qquad (*)
$$
이다. $f(u) = 1$이면 모든 $x$에서 $\theta(ux) = \theta(x)$이고 $\theta$가 단사이므로 $ux = x$이다. [[geometric-representation-is-faithful|기하 표현은 충실하다]]의 (1)에 의해 $u = 1$이다. 따라서 $f$는 $W'$에서 $W_I$로의 동형사상이고, 콕세터 계의 (1)에 의해 $(W_I; s_{i_1}, \dots, s_{i_k})$는 $M_I$의 콕세터 계이다.

**(2)** $w \in W_I$라 하자. (1)과 콕세터 계의 (3)에 의해 $w$는 글자가 모두 $I$에 속하는 낱말의 곱이다. 이런 낱말 가운데 길이가 가장 작은 것의 길이가 (1)의 콕세터 계에서 잰 $w$의 길이이고, 이것을 $\ell$이라 하자. $W$의 낱말이기도 하므로 $\operatorname{len}(w) \le \ell$이다. [[exchange-and-deletion-conditions|교환 조건과 삭제 조건]]의 (3)에 의해 그 낱말의 부분낱말 가운데 $w$의 가장 짧은 낱말이 있고, 그 글자는 모두 $I$에 속한다. 따라서 $\ell \le \operatorname{len}(w)$이고 $\operatorname{J}(w) \subseteq I$이다. 거꾸로 $\operatorname{J}(w) \subseteq I$이면 $w$는 $s_i$($i \in I$) 몇 개의 곱이므로 $w \in W_I$이다. 콕세터 계에서 $\operatorname{J}(w)$가 정해지는 것은 마쓰모토 정리의 (1)과 (4)이다.

**(3)** (i) 앞의 두 등식은 정의와 콕세터 계의 (3)에서 나온다. $s_i$의 가장 짧은 낱말은 글자가 하나이고 $s_1, \dots, s_n$은 서로 다르므로(콕세터 행렬의 쌍선형 형식과 기하 표현의 (5)) $\operatorname{J}(s_i) = \{i\}$이다. (2)에 의해 $s_i \in W_I$인 것은 정확히 $i \in I$일 때이다. (ii) $I \subseteq K$이면 $W_I \subseteq W_K$이다. 거꾸로 $W_I \subseteq W_K$이면 $i \in I$마다 $s_i \in W_K$이므로 (i)에 의해 $i \in K$이다. (iii) (2)에 의해 $w \in W_I \cap W_K$인 것은 정확히 $\operatorname{J}(w) \subseteq I$이고 $\operatorname{J}(w) \subseteq K$일 때, 곧 $\operatorname{J}(w) \subseteq I \cap K$일 때이다. $W_{I \cup K}$는 $W_I$와 $W_K$를 포함하고, $W_I \cup W_K$를 포함하는 부분군은 $i \in I \cup K$인 $s_i$를 모두 원소로 가지므로 $W_{I \cup K}$를 포함한다.

**(4)** $\theta$의 성질은 (1)에서 보였다. $w \in W_I$이면 $w = f(u)$인 $u \in W'$이 있으므로 $(*)$에 의해 $w$는 $\theta(V') = V_I$를 $V_I$ 안으로 보낸다. 따라서 $\Phi_I \subseteq V_I$이고, $\Phi_I \subseteq \Phi$는 정의에서 바로 나온다. $M_I$의 근은 $u\alpha'_p$ 꼴이고 $(*)$에 의해 $\theta(u\alpha'_p) = f(u)\alpha_{i_p}$이므로, $\theta$는 $M_I$의 근 전체를 $\Phi_I$로 보낸다. $\theta(x)$의 $\alpha_{i_p}$의 계수는 $x$의 $\alpha'_p$의 계수와 같고 나머지 계수는 $0$이므로, $M_I$의 근 $\gamma$가 양근인 것은 정확히 $\theta(\gamma) \in \Phi^+$일 때이다. 콕세터 군의 근의 (4)에 의해 $W'$이 유한한 것은 정확히 $M_I$의 근이 유한 개일 때이고, $\theta$는 단사이며 $W' \cong W_I$이므로 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[칸막이를 친 줄]
$S_5$에서 $s_i$를 $i$와 $i + 1$을 바꾸는 호환이라 하면 $(S_5; s_1, \dots, s_4)$는 콕세터 계입니다. $I = \{1, 2, 4\}$이면 $W_I$는 $\{1, 2, 3\}$을 $\{1, 2, 3\}$으로, $\{4, 5\}$를 $\{4, 5\}$로 보내는 치환 전체입니다. 원소는 $3! \cdot 2! = 12$개입니다. $K = \{2, 3\}$이면 $W_K$는 $1$과 $5$를 고정하는 치환 $6$개이고, $W_I \cap W_K = W_{\{2\}} = \{1, s_2\}$입니다. 두 조건을 함께 만족하는 치환을 직접 찾아도 $2$와 $3$을 바꾸는 것과 항등치환뿐입니다.
:::

:::example[전체는 무한한데 부분은 모두 유한한 경우]
$n = 3$이고 $m(1, 2) = m(2, 3) = m(1, 3) = 3$이면 $W$는 무한군입니다. $\alpha_1 + \alpha_2 + \alpha_3$은 모든 $\alpha_i$와의 $B$의 값이 $1 - \tfrac{1}{2} - \tfrac{1}{2} = 0$이어서 $B$는 내적이 아닙니다. 그런데 $I$가 $\{1, 2, 3\}$이 아니면 $W_I$의 원소는 $1$개, $2$개, $6$개 가운데 하나입니다. 생성원을 하나만 치워도 유한군이 됩니다.
:::

:::counterexample[생성원이 아닌 반사로 만든 부분군]
길이가 그대로라는 것은 생성원의 일부로 만든 부분군의 성질입니다. $m(1, 2) = 4$이고 $t = s_2s_1s_2$라 합시다. $s_1t = ts_1$이므로 $\{1, s_1, t, s_1t\}$는 부분군이고, $s_1$과 $t$는 이 부분군을 콕세터 계로 만듭니다. 그 계에서 $t$의 길이는 $1$이지만 $W$에서 $\operatorname{len}(t) = 3$입니다.
:::

:::counterexample[곱집합은 부분군이 아닐 수 있다]
$\langle W_I \cup W_K \rangle$를 $\{xy : x \in W_I,\ y \in W_K\}$로 바꿀 수 없습니다. $m(1, 2) = 3$, $I = \{1\}$, $K = \{2\}$이면 이 집합은 $\{1, s_1, s_2, s_1s_2\}$입니다. 원소가 $4$개이고 $s_2s_1$을 원소로 갖지 않습니다. $W_{\{1, 2\}}$의 원소는 $6$개입니다.
:::

## 확인 질문

:::check[$W_I$는 언제나 $W$의 정규부분군인가?]
아닙니다. $m(1, 2) = 3$이고 $I = \{1\}$이면 $s_2s_1s_2$의 글자의 집합은 $\{1, 2\}$이므로 $W_I$에 속하지 않습니다. 그래서 $W_I$를 켤레로 옮긴 것까지 모아 매개 부분군이라 부릅니다.
:::

:::check[$n$개의 생성원을 하나도 빼지 않고 다 써야만 쓸 수 있는 원소가 있는가?]
있습니다. (2)에 의해 $\operatorname{J}(w) = \{1, \dots, n\}$인 원소를 찾으면 되고, $w = s_1s_2 \cdots s_n$이 그렇습니다. 낱말 $1\,2 \cdots n$이 가장 짧은 낱말이 아니라면 삭제 조건에 의해 어떤 두 자리 $p < q$를 지운 낱말의 곱도 $w$입니다. 그러면 $s_p \cdots s_q = s_{p+1} \cdots s_{q-1}$이므로 $s_p$가 $W_{\{p+1, \dots, q\}}$에 속하게 되어 (3)의 (i)에 어긋납니다. 따라서 이 낱말은 가장 짧고, 그 글자의 집합은 $\{1, \dots, n\}$입니다.
:::
