---
title: 길이와 뒤집히는 양근
title_en: Length and Inverted Positive Roots
aliases: [콕세터 군의 길이, 가장 짧은 낱말, 뒤집히는 양근, 길이 함수, length function of a Coxeter group, reduced word, reduced expression, inversion set, inverted positive roots]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "콕세터 군의 원소의 길이는 그 원소가 음근으로 보내는 양근의 수와 같고, 언제나 유한하다. 생성원을 하나 곱하면 길이는 정확히 1 만큼 바뀌며 느는지 주는지는 근의 부호로 정해진다. 가장 짧은 낱말에서 뒤집히는 양근을 글자마다 하나씩 읽어 낸다."
requires: [set, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, even-and-odd, group, group-homomorphism, finite-product-in-a-group, word-length-and-half-planes, coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix, geometric-representation-is-faithful, root-system-of-a-coxeter-group]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1 Coxeter groups, 1.1, p.11; Lemma 1.2, p.11"
    checked: original
    note: "길이와 가장 짧은 표현의 정의, (1)의 부호와 (1)의 (iii)은 출처와 같고, 길이가 1 만큼 바뀐다는 증명도 출처처럼 부호로 한다. (3)과 (4)의 증명은 이 항목의 근의 정의에 맞춘 귀납법이다."
  - ref: mathlib4-coxeter-groups
    loc: "CoxeterSystem.length_eq_zero_iff, Mathlib/GroupTheory/Coxeter/Length.lean:95; CoxeterSystem.length_inv, Mathlib/GroupTheory/Coxeter/Length.lean:105; CoxeterSystem.length_mul_le, Mathlib/GroupTheory/Coxeter/Length.lean:114; CoxeterSystem.length_eq_one_iff, Mathlib/GroupTheory/Coxeter/Length.lean:159; CoxeterSystem.length_mul_simple, Mathlib/GroupTheory/Coxeter/Length.lean:178; CoxeterSystem.length_simple_mul, Mathlib/GroupTheory/Coxeter/Length.lean:185; CoxeterSystem.IsReduced.take, Mathlib/GroupTheory/Coxeter/Length.lean:212; CoxeterSystem.IsReduced.drop, Mathlib/GroupTheory/Coxeter/Length.lean:216"
    checked: original
    note: "(1)의 길이에 관한 사실들에 해당한다. length_mul_simple 과 length_simple_mul 이 (1)의 (iii)의 오른쪽과 왼쪽에 곱하는 경우이다."
  - ref: geck-malle-reflection-groups
    loc: "2.12. Proposition, p.16; 2.15, (b), p.19"
    checked: original
    note: "유한 콕세터 계에서, 생성원을 곱할 때 길이가 늘고 주는 것을 근의 부호로 읽는다는 것과 길이가 음근이 되는 양근의 개수라는 것을 증명 없이 적는다. (2)와 (3)이 이것이다. 2.15 는 군이 무한할 수 있는 경우에 (2)의 왼쪽에 곱하는 꼴을 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 교환 조건과 마쓰모토 정리의 증명, 예의 낱말 계산을 다시 따지고 설명 글의 거짓 문장을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계와 부호 준동형 $\varepsilon$은 [[coxeter-system|콕세터 계]], 단순근 $\alpha_i$는 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]], 양근의 집합 $\Phi^+$와 음근의 집합 $\Phi^-$, $wv$라는 표기는 [[root-system-of-a-coxeter-group|콕세터 군의 근]]의 것이다. $n$은 $0$ 이상인 정수이고 $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬의 콕세터 계이다.

**낱말.** $0$ 이상인 정수 $k$와 $1$ 이상 $n$ 이하인 정수의 열 $i_1, \dots, i_k$를 길이가 $k$인 **낱말**이라 하고 $i_1 \cdots i_k$로 쓴다. 각 $i_j$를 낱말의 **글자**, $s_{i_1} \cdots s_{i_k} \in W$를 낱말의 **곱**이라 한다. 길이가 $0$인 낱말은 하나뿐이고 그 곱은 $1$이다.

**길이.** 곱이 $w \in W$인 낱말의 길이 가운데 가장 작은 것을 $w$의 **길이**(length)라 하고 $\operatorname{len}(w)$로 쓴다. $n \ge 1$이면 이것은 [[word-length-and-half-planes|낱말의 길이와 반쪽들]]의 $\operatorname{wl}(w)$이다. 곱이 $w$이고 길이가 $\operatorname{len}(w)$인 낱말을 $w$의 **가장 짧은 낱말**(reduced word)이라 한다. 어떤 원소의 가장 짧은 낱말인 낱말을 그냥 **가장 짧은 낱말**이라 한다.

**뒤집히는 양근.** $w \in W$에 대하여
$$
\operatorname{Neg}(w) = \{\beta \in \Phi^+ : w\beta \in \Phi^-\}
$$
로 쓰고, 그 원소를 $w$가 **뒤집는** 양근이라 한다.

다음이 성립한다. $w$, $w' \in W$이고 $1 \le i \le n$이다.

1. (길이의 성질)
   - (i) $\operatorname{len}(w) = 0$인 것은 정확히 $w = 1$일 때이고, $\operatorname{len}(w) = 1$인 것은 정확히 $w = s_j$인 $j$가 있을 때이다.
   - (ii) $\operatorname{len}(w^{-1}) = \operatorname{len}(w)$이고 $\operatorname{len}(ww') \le \operatorname{len}(w) + \operatorname{len}(w')$이다. 가장 짧은 낱말에서 이웃한 글자 몇 개를 떼어 낸 낱말도 가장 짧은 낱말이다.
   - (iii) $\varepsilon(w) = (-1)^{\operatorname{len}(w)}$이다. $\operatorname{len}(ws_i)$는 $\operatorname{len}(w) + 1$이거나 $\operatorname{len}(w) - 1$이고, $\operatorname{len}(s_iw)$도 그러하다.
2. (**길이와 근의 부호**) $w\alpha_i \in \Phi^+$인 것은 정확히 $\operatorname{len}(ws_i) = \operatorname{len}(w) + 1$일 때이고, $w\alpha_i \in \Phi^-$인 것은 정확히 $\operatorname{len}(ws_i) = \operatorname{len}(w) - 1$일 때이다. $w^{-1}\alpha_i \in \Phi^+$인 것은 정확히 $\operatorname{len}(s_iw) = \operatorname{len}(w) + 1$일 때이고, $w^{-1}\alpha_i \in \Phi^-$인 것은 정확히 $\operatorname{len}(s_iw) = \operatorname{len}(w) - 1$일 때이다.
3. (**길이는 뒤집히는 양근의 수**) $\operatorname{Neg}(w)$는 유한집합이고 $\operatorname{len}(w) = |\operatorname{Neg}(w)|$이다. 특히 $\operatorname{Neg}(w) = \emptyset$이면 $w = 1$이다.
4. (뒤집히는 양근의 목록) $i_1 \cdots i_k$가 $w$의 가장 짧은 낱말이면, $1 \le j \le k$인 $j$마다
   $$
   \beta_j = s_{i_k}s_{i_{k-1}} \cdots s_{i_{j+1}}\alpha_{i_j}
   $$
   로 둘 때($\beta_k = \alpha_{i_k}$이다) $\beta_1, \dots, \beta_k$는 서로 다르고 $\operatorname{Neg}(w) = \{\beta_1, \dots, \beta_k\}$이다.
:::

:::english
Coxeter systems and the sign homomorphism $\varepsilon$, the simple roots $\alpha_i$, the sets $\Phi^+$ and $\Phi^-$ of positive and negative roots, and the notation $wv$ are as in their entries. $n$ is an integer with $n \ge 0$ and $(W; s_1, \dots, s_n)$ is a Coxeter system of a Coxeter matrix of size $n$.

**Words.** A sequence $i_1, \dots, i_k$ of integers between $1$ and $n$, with $k \ge 0$, is a **word** of length $k$, written $i_1 \cdots i_k$. Each $i_j$ is a **letter** of the word and $s_{i_1} \cdots s_{i_k} \in W$ is the **product** of the word. There is exactly one word of length $0$, and its product is $1$.

**Length.** The smallest length of a word with product $w \in W$ is the **length** of $w$, written $\operatorname{len}(w)$. For $n \ge 1$ this is $\operatorname{wl}(w)$ of the entry on word length and half-planes. A word with product $w$ and length $\operatorname{len}(w)$ is a **reduced word** of $w$. A word which is a reduced word of some element is called a **reduced word**.

**Inverted positive roots.** For $w \in W$ we write $\operatorname{Neg}(w) = \{\beta \in \Phi^+ : w\beta \in \Phi^-\}$ and say that $w$ **inverts** the positive roots in this set.

The following hold, for $w$, $w' \in W$ and $1 \le i \le n$.

(1) (Properties of the length) (i) $\operatorname{len}(w) = 0$ if and only if $w = 1$, and $\operatorname{len}(w) = 1$ if and only if $w = s_j$ for some $j$. (ii) $\operatorname{len}(w^{-1}) = \operatorname{len}(w)$ and $\operatorname{len}(ww') \le \operatorname{len}(w) + \operatorname{len}(w')$. A word formed by some consecutive letters of a reduced word is reduced. (iii) $\varepsilon(w) = (-1)^{\operatorname{len}(w)}$. $\operatorname{len}(ws_i)$ is $\operatorname{len}(w) + 1$ or $\operatorname{len}(w) - 1$, and so is $\operatorname{len}(s_iw)$.

(2) (**Length and signs of roots**) $w\alpha_i \in \Phi^+$ if and only if $\operatorname{len}(ws_i) = \operatorname{len}(w) + 1$, and $w\alpha_i \in \Phi^-$ if and only if $\operatorname{len}(ws_i) = \operatorname{len}(w) - 1$. $w^{-1}\alpha_i \in \Phi^+$ if and only if $\operatorname{len}(s_iw) = \operatorname{len}(w) + 1$, and $w^{-1}\alpha_i \in \Phi^-$ if and only if $\operatorname{len}(s_iw) = \operatorname{len}(w) - 1$.

(3) (**Length is the number of inverted positive roots**) $\operatorname{Neg}(w)$ is a finite set and $\operatorname{len}(w) = |\operatorname{Neg}(w)|$. In particular $w = 1$ if $\operatorname{Neg}(w) = \emptyset$.

(4) (List of the inverted positive roots) Let $i_1 \cdots i_k$ be a reduced word of $w$ and put $\beta_j = s_{i_k}s_{i_{k-1}} \cdots s_{i_{j+1}}\alpha_{i_j}$ for $1 \le j \le k$, so that $\beta_k = \alpha_{i_k}$. Then $\beta_1, \dots, \beta_k$ are distinct and $\operatorname{Neg}(w) = \{\beta_1, \dots, \beta_k\}$.
:::

## 직관

책꽂이에 책이 뒤죽박죽 꽂혀 있습니다. 이웃한 두 권을 바꾸는 일만 되풀이해 순서대로 꽂으려면 몇 번이 필요할까요? 순서가 뒤집힌 두 권의 쌍을 세면 됩니다. 이웃한 두 권을 바꾸면 그 쌍 하나의 앞뒤만 달라지고 다른 쌍은 그대로이므로, 한 번에 뒤집힌 쌍이 하나씩만 늘거나 줄기 때문입니다.

콕세터 군에서는 양근이 쌍의 노릇을 합니다. 단순근의 반사 $s_i$는 양근 가운데 $\alpha_i$ 하나만 음근으로 보내고 나머지는 자리만 바꿉니다. 그래서 생성원 하나를 곱할 때마다 뒤집히는 양근은 하나씩만 늘거나 줄고, 가장 짧은 낱말에서는 줄어드는 일 없이 글자마다 하나씩 늡니다. (4)의 $\beta_j$는 $j$번째 글자가 책임지는 양근입니다.

길이를 정의대로 구하려면 그 원소의 낱말을 모두 견주어야 합니다. (3)은 그 일을 벡터의 부호를 세는 일로 바꿉니다.

## 증명

:::idea
(2)는 기하 표현의 충실성을 증명하며 얻은 것입니다. (3)과 (4)는 낱말의 길이에 대한 귀납법으로 한꺼번에 증명합니다. 마지막 글자 하나를 붙일 때 뒤집히는 양근의 집합이 어떻게 바뀌는지 보면 됩니다.
:::

:::hint
$w = w's_i$이고 $w'\alpha_i$가 양근이면 $w$는 $\alpha_i$를 뒤집습니다. $\alpha_i$가 아닌 양근 $\beta$는 언제 뒤집히나요? $w\beta = w'(s_i\beta)$입니다.
:::

:::hint
$s_i$는 $\Phi^+ - \{\alpha_i\}$를 자기 자신으로 보냅니다. $\operatorname{Neg}(w)$에서 $\alpha_i$를 뺀 것은 $\operatorname{Neg}(w')$의 상입니다.
:::

:::proof
$n = 0$이면 $W = \{1\}$이고 $\Phi^+ = \emptyset$이다. $\operatorname{len}(1) = 0 = |\operatorname{Neg}(1)|$이고, 확인할 $i$가 없으므로 모두 성립한다. $n \ge 1$이라 하자.

**(1)** (i) 첫 문장과 (ii)의 첫 문장은 낱말의 길이와 반쪽들의 (1)의 (i)이다. $s_j \ne 1$이므로 $\operatorname{len}(s_j) = 1$이고, 길이가 $1$인 원소는 글자 하나의 곱이다. 가장 짧은 낱말에서 이웃한 글자 몇 개를 떼어 낸 낱말과 곱이 같고 더 짧은 낱말이 있으면, 원래 낱말의 그 자리에 바꾸어 넣어 전체를 더 줄일 수 있으므로 모순이다. 이것이 (ii)의 둘째 문장이다. (iii) 콕세터 계의 (3)을 가장 짧은 낱말에 쓰면 $\varepsilon(w) = (-1)^{\operatorname{len}(w)}$이다. $\varepsilon(ws_i) = -\varepsilon(w)$이므로 $\operatorname{len}(ws_i) \ne \operatorname{len}(w)$이다. (ii)에 의해 $\operatorname{len}(ws_i) \le \operatorname{len}(w) + 1$이고, $w = (ws_i)s_i$이므로 $\operatorname{len}(w) \le \operatorname{len}(ws_i) + 1$이다. 따라서 둘 가운데 하나이다. 왼쪽도 같다.

**(2)** [[geometric-representation-is-faithful|기하 표현은 충실하다]]의 (2)에 의해 $w\alpha_i \in \Phi^+$이면 $\operatorname{len}(ws_i) = \operatorname{len}(w) + 1$이고 $w\alpha_i \in \Phi^-$이면 $\operatorname{len}(ws_i) = \operatorname{len}(w) - 1$이다. $w\alpha_i$는 $\Phi^+$와 $\Phi^-$ 가운데 정확히 하나에 속하므로 거꾸로도 성립한다. 이것을 $w^{-1}$에 쓰고 $\operatorname{len}(w^{-1}s_i) = \operatorname{len}(s_iw)$, $\operatorname{len}(w^{-1}) = \operatorname{len}(w)$를 쓰면 나머지를 얻는다.

**(3), (4)** 가장 짧은 낱말의 길이 $k$에 대한 귀납법으로 (4)를 보이면 (3)이 따라온다. $k = 0$이면 $w = 1$이고 $\operatorname{Neg}(1) = \emptyset$이다. $k \ge 1$이고 $k - 1$에서 성립한다고 하자. $i = i_k$, $w' = s_{i_1} \cdots s_{i_{k-1}}$이라 하면 $w = w's_i$이다. (1)의 (ii)에 의해 $i_1 \cdots i_{k-1}$은 $w'$의 가장 짧은 낱말이고 $\operatorname{len}(w's_i) = \operatorname{len}(w') + 1$이므로 (2)에 의해 $w'\alpha_i \in \Phi^+$이다. 귀납 가정에서 $\operatorname{Neg}(w')$은 서로 다른
$$
\begin{gathered}
\beta'_j = s_{i_{k-1}} \cdots s_{i_{j+1}}\alpha_{i_j} \\
(1 \le j \le k - 1)
\end{gathered}
$$
의 집합이고, $s_i\beta'_j = \beta_j$이다.

$w\alpha_i = -w'\alpha_i \in \Phi^-$이므로 $\alpha_i \in \operatorname{Neg}(w)$이다. $\beta \in \Phi^+$이고 $\beta \ne \alpha_i$이면 콕세터 군의 근의 (3)에 의해 $s_i\beta \in \Phi^+$이고 $w\beta = w'(s_i\beta)$이므로, $\beta \in \operatorname{Neg}(w)$인 것은 정확히 $s_i\beta \in \operatorname{Neg}(w')$일 때이다. $w'\alpha_i \in \Phi^+$이므로 $\operatorname{Neg}(w')$은 $\alpha_i$를 원소로 갖지 않고, $s_i$는 $\Phi^+ - \{\alpha_i\}$에서 자기 자신으로의 전단사이다. 따라서
$$
\begin{aligned}
&\operatorname{Neg}(w) \\
&\quad = \{\alpha_i\} \cup \{s_i\beta' : \beta' \in \operatorname{Neg}(w')\} \\
&\quad = \{\beta_k\} \cup \{\beta_1, \dots, \beta_{k-1}\}
\end{aligned}
$$
이고, $\beta_1, \dots, \beta_{k-1}$은 서로 다르며 모두 $\alpha_i = \beta_k$와 다르다. 그러므로 $k$에서도 성립하고, $\operatorname{Neg}(w)$의 원소는 $k = \operatorname{len}(w)$개이다. $\operatorname{Neg}(w) = \emptyset$이면 $\operatorname{len}(w) = 0$이므로 $w = 1$이다.
:::

## 예시와 반례

:::example[뒤집히는 양근을 글자마다 읽기]
$n = 3$, $m(1, 2) = m(2, 3) = 3$, $m(1, 3) = 2$이고 $w = s_1 s_2 s_3$이라 합시다. (4)의 식으로 계산하면
$$
\begin{aligned}
\beta_3 &= \alpha_3, \\
\beta_2 &= s_3\alpha_2 = \alpha_2 + \alpha_3, \\
\beta_1 &= s_3 s_2\alpha_1 = \alpha_1 + \alpha_2 + \alpha_3
\end{aligned}
$$
입니다. 이 낱말이 가장 짧은지는 (2)로 확인합니다. $s_1\alpha_2 = \alpha_1 + \alpha_2$와 $s_1 s_2\alpha_3 = \alpha_1 + \alpha_2 + \alpha_3$이 모두 양근이므로 글자를 붙일 때마다 길이가 늘었습니다. 길이는 $3$이고 뒤집히는 양근도 셋입니다.
:::

:::example[근이 무한히 많은 경우]
$n = 2$, $m(1, 2) = \infty$이고 $w = s_1 s_2$라 합시다. 양근은 무한히 많지만 $w$가 뒤집는 것은 $\beta_2 = \alpha_2$와 $\beta_1 = s_2\alpha_1 = \alpha_1 + 2\alpha_2$ 둘뿐입니다. $(s_1 s_2)^k$이 뒤집는 양근은 $2k$개로, $k$가 커지면 끝없이 늘지만 원소 하나마다는 유한합니다.
:::

:::counterexample[가장 짧지 않은 낱말에는 (4)의 식이 통하지 않는다]
$m(1, 2) = 3$에서 낱말 $1\,2\,1\,2$는 가장 짧지 않습니다. (4)의 식을 억지로 쓰면 $\beta_4 = \alpha_2$, $\beta_3 = s_2\alpha_1 = \alpha_1 + \alpha_2$, $\beta_2 = s_2 s_1\alpha_2 = \alpha_1$, $\beta_1 = s_2 s_1 s_2\alpha_1 = -\alpha_2$입니다. 음근이 섞여 나오고, 곱은 $s_1 s_2 s_1 s_2 = s_2 s_1$이므로 실제로 뒤집히는 양근은 둘뿐입니다.
:::

## 확인 질문

:::check[$i \ne j$이고 $ws_i$와 $ws_j$가 모두 $w$보다 길면 $\operatorname{len}(ws_is_j) = \operatorname{len}(w) + 2$인가?]
그렇습니다. $\operatorname{len}(ws_i) = \operatorname{len}(w) + 1$이므로 $ws_i\alpha_j$가 양근인지만 보면 됩니다. $s_i\alpha_j = \alpha_j - 2B(\alpha_i, \alpha_j)\alpha_i$이고 $-2B(\alpha_i, \alpha_j) \ge 0$입니다. (2)에 의해 $w\alpha_i$와 $w\alpha_j$는 양근이므로 $ws_i\alpha_j$의 계수도 모두 $0$ 이상입니다.
:::

:::check[$W$가 유한하고 $w$가 모든 양근을 뒤집으면 $\operatorname{len}(w)$는?]
$|\Phi^+|$입니다. (3)에 의해 길이는 뒤집히는 양근의 수이기 때문입니다. 어떤 원소의 길이도 $|\Phi^+|$보다 클 수 없으므로 이런 $w$는 가장 긴 원소입니다.
:::
