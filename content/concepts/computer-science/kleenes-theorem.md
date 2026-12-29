---
title: 클리니 정리
title_en: Kleene's Theorem
aliases: [클레이니 정리, 정규표현식과 유한 오토마톤, 정규언어와 정규표현식, Kleene theorem, regular expressions and finite automata]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 유한 오토마톤이 받아들이는 언어는 정확히 정규표현식이 나타내는 언어이다. 따라서 정규언어 전체는 빈 언어와 글자 하나로 된 언어를 갖고 합집합, 이어 붙이기, 별에 닫힌 가장 작은 모음이다. 오토마톤에서 식을 얻을 때는 중간에 지나도 되는 상태를 하나씩 늘려 가며 언어를 구한다.
requires: [regular-expression, concatenation-and-star-of-regular-languages, boolean-operations-on-regular-languages, finite-languages-are-regular, deterministic-finite-automaton, laws-of-language-operations, formal-language, string-of-symbols, power-set, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "6절, p.13, Theorem 3, pp.13–14, Theorem 4"
    checked: original
    note: "정규표현식이 나타내는 언어가 정규언어라는 쪽은 출처의 증명(Theorem 3)과 같다. 거꾸로 가는 쪽은 다르다. 출처는 화살표에 식을 단 그림에서 상태를 하나씩 지우고, 이 항목은 중간에 지나도 되는 상태를 1 부터 하나씩 늘리는 재귀로 언어를 구한다. 상태 하나를 지울 때 나오는 식 φ₁φ₃*φ₂(Figure 5)와 이 항목의 재귀식의 둘째 항이 같은 꼴이다."
  - ref: wingbrant-regular-languages-derivatives
    loc: "2장, Definition 19, p.17; 4.3절, Theorem 27, p.34, Theorem 29, pp.35–36, Theorem 30, pp.37–38"
    checked: original
    note: "출처는 이 정리를 클리니의 정리로 부르고, 오토마톤에서 정규언어로 가는 쪽은 언어의 연립식을 세워 풀어(Theorem 29), 거꾸로 가는 쪽은 왼쪽 몫을 상태로 삼아(Theorem 30) 증명한다. 출처의 정규언어(Definition 19, p.17)는 ∅, {ε}, {a} 에서 시작해 별, 합집합, 이어 붙이기로 만드는 언어이고, 이 항목의 (2)가 그 정의와 오토마톤의 정의가 같다는 문장이다. (2)의 (가)는 {ε} 을 따로 두지 않는다. {ε} 은 ∅ 의 별이다."
  - ref: coq-reglang
    loc: "regexp.v:248 (L_rec), 285 (R), 307 (dfa_to_re_correct), 359 (regularP)"
    checked: original
    note: "(1)은 regularP 이다. 중간에 지나도 되는 상태의 집합에 상태를 하나씩 더하며 언어를 구하는 재귀식 L_rec 이 (3)의 재귀식과 같은 꼴이다."
  - ref: bousquet-melou-rational-algebraic-series
    loc: "2.3절, p.7, Theorem 2.3"
    checked: original
    note: "출처는 오토마톤이 알아보는 언어가 유한 언어에서 합집합, 곱, 별로 만드는 언어와 같다고 적고 증명은 다른 문헌을 인용한다. (2)와 가까운 문장이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이고, 정규표현식 $\alpha$와 그것이 나타내는 언어 $L(\alpha)$는 [[regular-expression|정규표현식]]의 것이다. 언어의 연산은 [[formal-language|언어와 언어의 연산]]의 것이고, $\Sigma$는 알파벳이다.

1. (클리니 정리) $\Sigma$ 위의 언어 $L$이 정규언어인 것은 정확히 $L = L(\alpha)$인 $\Sigma$ 위의 정규표현식 $\alpha$가 있을 때이다.
2. (가장 작은 모음) $\Sigma$ 위의 정규언어 전체의 집합 $\mathcal{R} \subseteq \mathscr{P}(\Sigma^*)$는 다음 두 조건을 만족하고, 두 조건을 만족하는 $\mathscr{P}(\Sigma^*)$의 부분집합은 모두 $\mathcal{R}$을 포함한다.
   - (가) $\emptyset$과, 모든 글자 $a \in \Sigma$에 대한 $\{a\}$를 원소로 갖는다.
   - (나) $K$와 $M$이 원소이면 $K \cup M$, $KM$, $K^{\star}$도 원소이다.
3. (중간에 지나는 상태) $\mathcal{A} = (\{1, 2, \dots, n\}, \Sigma, \delta, q_0, F)$가 결정적 유한 오토마톤이라 하자. $1 \le i, j \le n$과 $0 \le k \le n$에 대하여, $\hat{\delta}(i, w) = j$이고 $w$의 앞부분 $u$가 $u \ne \varepsilon$, $u \ne w$이면 늘 $\hat{\delta}(i, u) \le k$인 단어 $w$ 전체의 언어를 $K^{k}_{ij}$로 쓰자. 위의 $k$는 거듭제곱이 아니라 번호이다. 그러면 $0 \le k < n$일 때, $l = k + 1$로 두면
   $$
   K^{l}_{ij} = K^{k}_{ij} \cup K^{k}_{il}\,(K^{k}_{ll})^{\star}\,K^{k}_{lj}
   $$
   이고, $L(\mathcal{A})$는 언어 $K^{n}_{q_0 f}$($f \in F$)들의 합집합이다.
:::

:::english
Regular languages are as in "deterministic finite automaton", and regular expressions $\alpha$ and the languages $L(\alpha)$ they denote are as in "regular expression". Operations on languages are as in "languages and operations on languages", and $\Sigma$ is an alphabet.

1. (Kleene's theorem) A language $L$ over $\Sigma$ is regular exactly when there is a regular expression $\alpha$ over $\Sigma$ with $L = L(\alpha)$.
2. (The smallest family) The set $\mathcal{R} \subseteq \mathscr{P}(\Sigma^*)$ of all regular languages over $\Sigma$ satisfies the following two conditions, and every subset of $\mathscr{P}(\Sigma^*)$ satisfying them contains $\mathcal{R}$.
   - (a) It has $\emptyset$ and $\{a\}$, for every letter $a \in \Sigma$, as elements.
   - (b) If $K$ and $M$ are elements, then so are $K \cup M$, $KM$ and $K^{\star}$.
3. (States passed on the way) Let $\mathcal{A} = (\{1, 2, \dots, n\}, \Sigma, \delta, q_0, F)$ be a deterministic finite automaton. For $1 \le i, j \le n$ and $0 \le k \le n$, write $K^{k}_{ij}$ for the language of all words $w$ such that $\hat{\delta}(i, w) = j$ and $\hat{\delta}(i, u) \le k$ for every prefix $u$ of $w$ with $u \ne \varepsilon$, $u \ne w$. The upper $k$ is an index, not a power. Then for $0 \le k < n$, putting $l = k + 1$,
   $$
   K^{l}_{ij} = K^{k}_{ij} \cup K^{k}_{il}\,(K^{k}_{ll})^{\star}\,K^{k}_{lj},
   $$
   and $L(\mathcal{A})$ is the union of the languages $K^{n}_{q_0 f}$ ($f \in F$).
:::

## 직관

오토마톤은 단어를 읽는 기계이고 정규표현식은 단어를 만드는 설명서입니다. 모양이 전혀 다른 두 가지가 같은 언어를 나타낸다는 것이 이 정리입니다. 한쪽은 이미 준비되어 있습니다. 식은 합집합, 이어 붙이기, 별로 만들어지고 정규언어는 이 셋에 닫혀 있으므로, 식을 만드는 순서대로 오토마톤을 만들면 됩니다.

거꾸로 오토마톤에서 식을 얻는 일은 여행 경로를 설명하는 일과 비슷합니다. 상태를 도시라 하고, 도시 $i$에서 $j$로 가는 모든 경로를 설명하고 싶습니다. 처음에는 중간에 다른 도시를 들르지 않는 경로만 봅니다. 그런 경로는 글자 하나이거나(또는 $i = j$일 때 제자리), 유한 개뿐입니다. 다음에는 도시 $1$을 들러도 되게 합니다. 그러면 새 경로는 "$1$까지 간다, $1$에서 $1$로 도는 것을 몇 번이든 한다, $1$에서 $j$로 간다"로 나뉩니다. 이것이 (3)의 식입니다. "몇 번이든"이 별입니다. 들러도 되는 도시를 하나씩 늘려 모두 허락하면 모든 경로를 설명한 것이 됩니다.

## 증명

:::idea
식에서 언어로 가는 쪽은 정규표현식에 대한 귀납법이다. 오토마톤에서 식으로 가는 쪽은 (3)의 재귀식을 $k$에 대한 귀납법으로 쓴다. 재귀식은 단어를 중간에 상태 $k + 1$에 있는 모든 자리에서 자르면 나온다.
:::

:::hint
$K^0_{ij}$에 드는 단어의 길이는 얼마까지 가능할까요?
:::

:::hint
$K^{k+1}_{ij}$의 단어 $w$를 읽는 동안 중간에 상태 $k + 1$에 있는 때가 $t$번이라 합시다. 그 자리에서 자르면 조각은 $t + 1$개입니다. 각 조각을 읽는 중간에는 어떤 상태만 지날까요?
:::

:::proof
단어 $w$의 앞부분 $u$가 $u \ne \varepsilon$, $u \ne w$이면 $u$를 $w$의 중간 앞부분이라 하자. $u$가 $w$의 중간 앞부분인 것은 정확히 $u$가 $w$의 앞부분이고 $0 < |u| < |w|$일 때이다([[string-of-symbols|기호열]]의 (5)(i)).

**(3)** 정의에서 $K^k_{ij} \subseteq K^l_{ij}$이다. 먼저 다음을 보인다.

(가) $x \in K^l_{il}$이고 $z \in K^l_{lj}$이면 $xz \in K^l_{ij}$이다.

[[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (1)에 의해 $\hat{\delta}(i, xz) = \hat{\delta}(l, z) = j$이다. $u$가 $xz$의 중간 앞부분이면 기호열의 (5)(iv)에 의해 $u$는 $x$의 앞부분이거나 $z$의 앞부분 $z'$으로 $u = xz'$이다. $u$가 $x$의 중간 앞부분이면 $\hat{\delta}(i, u) \le l$이고, $u = x$이면 $\hat{\delta}(i, u) = l$이다. $u = xz'$이고 $z' \ne \varepsilon$이면 $u \ne xz$이므로 $z' \ne z$이고, $\hat{\delta}(i, u) = \hat{\delta}(l, z') \le l$이다.

오른쪽이 왼쪽에 들어 있음을 보이자. $x \in K^k_{il}$, $y_1, \dots, y_r \in K^k_{ll}$($r \ge 0$), $z \in K^k_{lj}$이면 이들은 각각 $K^l_{il}$, $K^l_{ll}$, $K^l_{lj}$의 원소이고, (가)를 거듭 쓰면 $xy_1 \in K^l_{il}$, $xy_1y_2 \in K^l_{il}$, …, 마지막에 $xy_1 \cdots y_rz \in K^l_{ij}$이다.

왼쪽이 오른쪽에 들어 있음을 보이자. $w \in K^l_{ij}$이고, $w$의 중간 앞부분 $u$ 가운데 $\hat{\delta}(i, u) = l$인 것이 $t$개라 하자. $t = 0$이면 모든 중간 앞부분 $u$에서 $\hat{\delta}(i, u) \le k$이므로 $w \in K^k_{ij}$이다. $t \ge 1$이면 그 앞부분들을 길이가 짧은 것부터 $u_1, u_2, \dots, u_t$라 하자. 기호열의 (5)(iii)에 의해 $s \ge 2$이면 $u_{s-1}$은 $u_s$의 앞부분이므로 $u_s = u_{s-1}y_s$인 $y_s$가 있고, $w = u_tz$인 $z$가 있다. 그러면 $w = u_1y_2 \cdots y_tz$이다.
- $\hat{\delta}(i, u_1) = l$이다. $u_1$의 중간 앞부분 $u$는 $w$의 중간 앞부분이고 $u_1$보다 짧으므로 $\hat{\delta}(i, u)$는 $l$ 이하이고 $l$이 아니다. 곧 $k$ 이하이고 $u_1 \in K^k_{il}$이다.
- $2 \le s \le t$이면 결정적 유한 오토마톤의 (1)에 의해 $\hat{\delta}(l, y_s) = \hat{\delta}(i, u_s) = l$이다. $v$가 $y_s$의 중간 앞부분이면 $u_{s-1}v$는 길이가 $|u_{s-1}|$보다 크고 $|u_s|$보다 작은 $w$의 앞부분이므로 $\hat{\delta}(l, v) = \hat{\delta}(i, u_{s-1}v)$는 $l$ 이하이고 $l$이 아니다. 따라서 $y_s \in K^k_{ll}$이다.
- $\hat{\delta}(l, z) = \hat{\delta}(i, w) = j$이다. $v$가 $z$의 중간 앞부분이면 $u_tv$는 길이가 $|u_t|$보다 큰 $w$의 중간 앞부분이므로 $\hat{\delta}(l, v) = \hat{\delta}(i, u_tv) \le k$이다. 따라서 $z \in K^k_{lj}$이다.

따라서 $w \in K^k_{il}(K^k_{ll})^{\star}K^k_{lj}$이다. $k = n$이면 중간 앞부분에 관한 조건은 늘 성립하므로 $K^n_{ij} = \{w : \hat{\delta}(i, w) = j\}$이고, $w \in L(\mathcal{A})$인 것은 정확히 어떤 $f \in F$에서 $w \in K^n_{q_0f}$일 때이다.

**(1)** $L = L(\alpha)$이면 $L$이 정규언어임을 [[regular-expression|정규표현식]]의 (1)의 귀납법으로 보인다. $\emptyset$, $\{\varepsilon\}$, $\{a\}$는 유한 언어이므로 [[finite-languages-are-regular|유한 언어는 정규언어이다]]의 (1)에 의해 정규언어이다. $L(\alpha)$와 $L(\beta)$가 정규언어이면 [[boolean-operations-on-regular-languages|정규언어의 여집합과 교집합]]의 (3)과 [[concatenation-and-star-of-regular-languages|정규언어의 이어 붙이기와 별]]의 (3)에 의해 합집합, 이어 붙이기, 별도 정규언어이다.

거꾸로 $L$이 정규언어라 하자. 결정적 유한 오토마톤의 (4)에 의해 $L = L(\mathcal{A})$이고 $\mathcal{A}$의 상태의 집합은 $\{1, \dots, n\}$이라 해도 된다. $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 모든 $i$, $j$에서 $K^k_{ij}$를 나타내는 정규표현식이 있음을 보인다. $k = 0$이라 하자. 상태는 $1$ 이상이므로 $K^0_{ij}$의 단어에는 중간 앞부분이 없고, 길이가 $2$ 이상인 단어에는 길이가 $1$인 중간 앞부분이 있으므로 $K^0_{ij}$의 단어의 길이는 $1$ 이하이다. 따라서 $K^0_{ij}$는 유한 언어이고 정규표현식의 (4)에 의해 어떤 정규표현식이 나타낸다. $k < n$이고 $k$에서 성립하면, (3)의 식의 오른쪽에 나오는 네 언어를 나타내는 정규표현식 $\alpha_1, \alpha_2, \alpha_3, \alpha_4$로 $K^{k+1}_{ij} = L(\alpha_1 + \alpha_2\alpha_3^{\star}\alpha_4)$이다. 마지막으로 $L$은 유한 개의 언어 $K^n_{q_0f}$($f \in F$)의 합집합이므로 정규표현식의 (4)에 의해 어떤 정규표현식이 나타낸다.

**(2)** $\mathcal{R}$이 두 조건을 만족하는 것은 (1)의 앞부분에서 인용한 것들이다. $\mathcal{S} \subseteq \mathscr{P}(\Sigma^*)$가 두 조건을 만족한다고 하자. 모든 정규표현식 $\alpha$에서 $L(\alpha) \in \mathcal{S}$임을 귀납법으로 보인다. $L(\mathbf{0}) = \emptyset$과 $L(a) = \{a\}$는 (가)에 의해, $L(\mathbf{1}) = \{\varepsilon\} = \emptyset^{\star}$는 [[formal-language|언어와 언어의 연산]]의 (6)과 (가), (나)에 의해 $\mathcal{S}$의 원소이고, 나머지는 (나)이다. (1)에 의해 $\mathcal{R} \subseteq \mathcal{S}$이다.
:::

## 예시와 반례

:::example[오토마톤에서 식을 구하기]
$\Sigma = \{a, b\}$에서 $b$로 끝나는 단어를 받아들이는 오토마톤을 상태 $1, 2$로 적읍시다. 처음 상태는 $1$이고 끝 상태는 $2$입니다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $1$ (처음) | $1$ | $2$ |
| $2$ (끝) | $1$ | $2$ |

$K^0$은 표에서 바로 읽습니다. $K^0_{11} = \{\varepsilon, a\}$, $K^0_{12} = \{b\}$, $K^0_{21} = \{a\}$, $K^0_{22} = \{\varepsilon, b\}$입니다. 상태 $1$을 지나도 되게 하면
$$
\begin{aligned}
K^1_{12} &= \{b\} \cup \{\varepsilon, a\}\{\varepsilon, a\}^{\star}\{b\} \\
&= \{a\}^{\star}\{b\}, \\
K^1_{22} &= \{\varepsilon, b\} \cup \{a\}\{\varepsilon, a\}^{\star}\{b\} \\
&= \{\varepsilon\} \cup \{a\}^{\star}\{b\}
\end{aligned}
$$
입니다. 상태 $2$까지 지나도 되게 하면 $K^2_{12} = K^1_{12} \cup K^1_{12}(K^1_{22})^{\star}K^1_{22}$이고, $M = \{a\}^{\star}\{b\}$라 하면 $(\{\varepsilon\} \cup M)^{\star} = M^{\star}$이므로 이것은 $MM^{\star}$입니다. 식으로 적으면 $a^{\star}b(a^{\star}b)^{\star}$이고, $b$로 끝나는 단어를 $b$마다 자른 모양입니다. $(a + b)^{\star}b$도 같은 언어를 나타냅니다.
:::

:::example[받아들이는 상태가 없을 때]
$F = \emptyset$이면 합칠 언어가 하나도 없으므로 $L(\mathcal{A}) = \emptyset$이고 식은 $\mathbf{0}$입니다. $\emptyset$을 나타내는 기호가 없으면 이 언어를 식으로 적을 수 없습니다. 글자와 $\mathbf{1}$에서 시작해 세 연산만 쓰면 언어에 늘 단어가 하나 이상 있기 때문입니다.
:::

:::counterexample[별을 빼면 유한 언어만 남는다]
조건 (나)에서 $K^{\star}$를 빼면 가장 작은 모음은 정규언어 전체가 아닙니다. 유한 언어 전체가 $\emptyset$과 $\{a\}$를 갖고 합집합과 이어 붙이기에 닫혀 있기 때문입니다. 글자가 하나라도 있으면 $\Sigma^*$는 무한하므로 이 모음에 들지 않습니다. 별을 빼면 $\{\varepsilon\} = \emptyset^{\star}$도 얻을 수 없습니다.
:::

## 확인 질문

:::check[aba 를 품지 않는 단어 전체를 나타내는 정규표현식이 있을까요? 식을 찾지 않고 답해 봅시다]
있습니다. $aba$를 품는 단어 전체는 정규언어이고, 정규언어의 여집합은 정규언어이므로 (1)에 의해 식이 있습니다. 정규표현식에는 여집합을 뜻하는 기호가 없지만, 오토마톤으로 옮겼다가 돌아오면 여집합의 식도 얻을 수 있습니다.
:::

:::check[(3)의 식에서 i 가 k + 1 이면 어떻게 될까요?]
$i = l$이면 식은 $K^l_{lj} = K^k_{lj} \cup K^k_{ll}(K^k_{ll})^{\star}K^k_{lj}$입니다. $\{\varepsilon\} \cup K^k_{ll}(K^k_{ll})^{\star} = (K^k_{ll})^{\star}$이므로 $(K^k_{ll})^{\star}K^k_{lj}$로 줄어듭니다. "$l$로 몇 번이든 돌아온 뒤 마지막으로 떠나 $j$로 간다"는 뜻입니다.
:::
