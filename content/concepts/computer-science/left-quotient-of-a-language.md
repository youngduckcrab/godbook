---
title: 왼쪽 몫 언어
title_en: Left Quotient of a Language
aliases: [왼쪽 몫, 언어의 왼쪽 몫, 정규표현식의 글자 지우기, 브조조프스키 도함수, left quotient, Brzozowski derivative, residual language]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 단어 u 로 시작하는 L 의 단어에서 u 를 떼고 남은 단어 전체를 L 의 u 에 의한 왼쪽 몫이라 한다. 글자 하나를 떼는 규칙을 합집합, 이어 붙이기, 별마다 구하고, 그것으로 정규표현식에서 글자를 하나씩 지워 단어가 언어에 드는지 판정한다. 정규언어의 왼쪽 몫은 정규언어이고 유한 개뿐이다.
requires: [regular-expression, deterministic-finite-automaton, laws-of-language-operations, formal-language, string-of-symbols, set-operations, family-of-sets, image-of-finite-set]
proof: full
sources:
  - ref: wingbrant-regular-languages-derivatives
    loc: "1.4절, Definition 14 (ε 이 드는지), Theorem 10, p.11; 1.5절, Definition 15, p.11, Theorem 11–12, pp.12–13, Theorem 13–14, p.14; 2.1절, Theorem 17, p.17, Theorem 18, p.18; 2.3절, Example 4, p.23; 3.1절, pp.28–29 (글자를 지워 판정하기); 4.3절, Theorem 28, p.35"
    checked: original
    note: "출처는 왼쪽 몫을 도함수(derivative)라 부르고 ∂ 로 쓴다. (1)은 Theorem 11 과 Theorem 13, (2)의 규칙은 Theorem 12, (3)은 Theorem 14, (5)는 Theorem 28 에 해당한다. (5)의 왼쪽 몫이 정규언어이고 유한 개라는 것을 출처는 오토마톤 없이 Theorem 17 과 Theorem 18 에서도 보인다. 별의 규칙은 출처가 거듭제곱마다의 식으로 보이고, 이 항목은 별의 단어에서 빈 단어가 아닌 첫 조각을 떼어 보인다. 출처의 정규표현식에는 교집합과 여집합의 기호도 있어 그 규칙도 식의 규칙에 들어간다. 예시 '빈 단어가 드는지 식에서 읽기'의 규칙은 식 (1.42)와 Theorem 10 이고, 확인 질문 '왼쪽 몫이 유한 개라는 것으로 어떤 언어가 정규언어가 아님을 보일 수 있을까요?'의 방법은 Example 4 에 있다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/MyhillNerode.lean:36 (leftQuotient), 40 (leftQuotient_nil), 44 (leftQuotient_append), 51 (leftQuotient_accepts_apply), 59 (finite_range_leftQuotient); RegularExpressions.lean:133 (matchEpsilon), 146 (deriv), 180 (rmatch), 300 (rmatch_iff_matches')"
    checked: original
    note: "이름 '왼쪽 몫'은 leftQuotient 를 옮긴 것이다. (1)은 leftQuotient_nil 과 leftQuotient_append, (5)는 leftQuotient_accepts_apply 와 finite_range_leftQuotient, (4)의 식의 규칙은 deriv, 판정은 rmatch_iff_matches' 에 해당한다."
  - ref: afp-formal-languages
    loc: "Regular_Set.thy:332 (Deriv), 335 (Derivs), 344 (Deriv_empty 등), 354 (Der_conc), 359 (Deriv_star); Derivatives.thy:37 (lang_deriv), 48 (matcher_correctness)"
    checked: original
    note: "(2)의 규칙은 Regular_Set.thy 의 보조정리들, (4)는 lang_deriv 와 matcher_correctness 에 해당한다. 별의 규칙은 형식화가 별을 푼 등식과 곱의 규칙에서 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
언어와 그 연산은 [[formal-language|언어와 언어의 연산]]의 것이고, 정규표현식 $\alpha$와 $L(\alpha)$, 그 위의 재귀는 [[regular-expression|정규표현식]]의 것이다. $\Sigma$가 알파벳이고 $L$, $M$이 $\Sigma$ 위의 언어라 하자. 단어 $u \in \Sigma^*$에 대하여
$$
u^{-1}L = \{v \in \Sigma^* : uv \in L\}
$$
을 $L$의 $u$에 의한 **왼쪽 몫**(left quotient)이라 한다. $u^{-1}$는 이 표기의 한 부분이며, 단어 $u$의 역원이 있다는 뜻이 아니다.

1. (단어를 떼기) $u, v \in \Sigma^*$이면 $\varepsilon^{-1}L = L$이고 $(uv)^{-1}L = v^{-1}(u^{-1}L)$이다. $u \in L$인 것은 정확히 $\varepsilon \in u^{-1}L$일 때이다.
2. (글자를 떼는 규칙) $a, b \in \Sigma$이고 $a \ne b$라 하자.
   - (i) $a^{-1}\emptyset = \emptyset$, $a^{-1}\{\varepsilon\} = \emptyset$, $a^{-1}\{a\} = \{\varepsilon\}$, $a^{-1}\{b\} = \emptyset$이다.
   - (ii) $a^{-1}(L \cup M) = a^{-1}L \cup a^{-1}M$, $a^{-1}(L \cap M) = a^{-1}L \cap a^{-1}M$이고 $a^{-1}(\Sigma^* - L) = \Sigma^* - a^{-1}L$이다.
   - (iii) $a^{-1}(LM)$은 $\varepsilon \in L$이면 $(a^{-1}L)M \cup a^{-1}M$이고, $\varepsilon \notin L$이면 $(a^{-1}L)M$이다.
   - (iv) $a^{-1}(L^{\star}) = (a^{-1}L)L^{\star}$이다.
3. (첫 글자로 나누기) $L$은 $L \cap \{\varepsilon\}$과, 글자 $a \in \Sigma$마다의 $\{a\}(a^{-1}L)$의 합집합이다. 이 언어들은 둘씩 서로 만나지 않는다.
4. (정규표현식에서 글자 지우기) 글자 $a \in \Sigma$와 정규표현식 $\alpha$에 대하여 정규표현식 $D_a\alpha$를 재귀로 다음과 같이 정한다($b \in \Sigma$, $b \ne a$).
   $$
   \begin{aligned}
   D_a\mathbf{0} &= \mathbf{0},\quad D_a\mathbf{1} = \mathbf{0}, \\
   D_aa &= \mathbf{1},\quad D_ab = \mathbf{0}, \\
   D_a(\alpha + \beta) &= D_a\alpha + D_a\beta, \\
   D_a(\alpha\beta) &= (D_a\alpha)\beta + D_a\beta \\
   &\qquad (\varepsilon \in L(\alpha)), \\
   D_a(\alpha\beta) &= (D_a\alpha)\beta \\
   &\qquad (\varepsilon \notin L(\alpha)), \\
   D_a(\alpha^{\star}) &= (D_a\alpha)\alpha^{\star}
   \end{aligned}
   $$
   그러면 $L(D_a\alpha) = a^{-1}L(\alpha)$이다. 따라서 단어 $w = a_1a_2 \cdots a_n$에 대하여 $\alpha_0 = \alpha$, $\alpha_i = D_{a_i}\alpha_{i-1}$($1 \le i \le n$)로 두면, $w \in L(\alpha)$인 것은 정확히 $\varepsilon \in L(\alpha_n)$일 때이다.
5. (오토마톤의 왼쪽 몫) $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$가 결정적 유한 오토마톤이고 $u \in \Sigma^*$이면 $u^{-1}L(\mathcal{A})$는 처음 상태만 $\hat{\delta}(q_0, u)$로 바꾼 오토마톤의 언어이다. 따라서 $L$이 정규언어이면 $u^{-1}L$은 모두 정규언어이고, 언어의 집합 $\{u^{-1}L : u \in \Sigma^*\}$은 유한집합이며 그 원소의 개수는 $L$을 받아들이는 결정적 유한 오토마톤의 상태의 수 이하이다.
:::

:::english
Languages and their operations are as in "languages and operations on languages", and regular expressions $\alpha$, the languages $L(\alpha)$ and recursion on expressions are as in "regular expression". Let $\Sigma$ be an alphabet and let $L$, $M$ be languages over $\Sigma$. For a word $u \in \Sigma^*$,
$$
u^{-1}L = \{v \in \Sigma^* : uv \in L\}
$$
is called the **left quotient** of $L$ by $u$. Here $u^{-1}$ is part of the notation; it does not mean that the word $u$ has an inverse.

1. (Removing words) If $u, v \in \Sigma^*$, then $\varepsilon^{-1}L = L$ and $(uv)^{-1}L = v^{-1}(u^{-1}L)$. We have $u \in L$ exactly when $\varepsilon \in u^{-1}L$.
2. (Rules for removing a letter) Let $a, b \in \Sigma$ and $a \ne b$.
   - (i) $a^{-1}\emptyset = \emptyset$, $a^{-1}\{\varepsilon\} = \emptyset$, $a^{-1}\{a\} = \{\varepsilon\}$, $a^{-1}\{b\} = \emptyset$.
   - (ii) $a^{-1}(L \cup M) = a^{-1}L \cup a^{-1}M$, $a^{-1}(L \cap M) = a^{-1}L \cap a^{-1}M$ and $a^{-1}(\Sigma^* - L) = \Sigma^* - a^{-1}L$.
   - (iii) $a^{-1}(LM)$ is $(a^{-1}L)M \cup a^{-1}M$ if $\varepsilon \in L$, and $(a^{-1}L)M$ if $\varepsilon \notin L$.
   - (iv) $a^{-1}(L^{\star}) = (a^{-1}L)L^{\star}$.
3. (Splitting by the first letter) $L$ is the union of $L \cap \{\varepsilon\}$ and the languages $\{a\}(a^{-1}L)$ for the letters $a \in \Sigma$. These languages are pairwise disjoint.
4. (Removing letters from regular expressions) For a letter $a \in \Sigma$ and a regular expression $\alpha$, define a regular expression $D_a\alpha$ by recursion as follows ($b \in \Sigma$, $b \ne a$).
   $$
   \begin{aligned}
   D_a\mathbf{0} &= \mathbf{0},\quad D_a\mathbf{1} = \mathbf{0}, \\
   D_aa &= \mathbf{1},\quad D_ab = \mathbf{0}, \\
   D_a(\alpha + \beta) &= D_a\alpha + D_a\beta, \\
   D_a(\alpha\beta) &= (D_a\alpha)\beta + D_a\beta \\
   &\qquad (\varepsilon \in L(\alpha)), \\
   D_a(\alpha\beta) &= (D_a\alpha)\beta \\
   &\qquad (\varepsilon \notin L(\alpha)), \\
   D_a(\alpha^{\star}) &= (D_a\alpha)\alpha^{\star}
   \end{aligned}
   $$
   Then $L(D_a\alpha) = a^{-1}L(\alpha)$. Hence, for a word $w = a_1a_2 \cdots a_n$, if $\alpha_0 = \alpha$ and $\alpha_i = D_{a_i}\alpha_{i-1}$ ($1 \le i \le n$), then $w \in L(\alpha)$ exactly when $\varepsilon \in L(\alpha_n)$.
5. (Left quotients of automata) If $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ is a deterministic finite automaton and $u \in \Sigma^*$, then $u^{-1}L(\mathcal{A})$ is the language of the automaton obtained by changing only the initial state to $\hat{\delta}(q_0, u)$. Hence, if $L$ is regular, then every $u^{-1}L$ is regular, and the set of languages $\{u^{-1}L : u \in \Sigma^*\}$ is finite, with at most as many elements as the number of states of any deterministic finite automaton accepting $L$.
:::

## 직관

사전에서 낱말을 찾을 때 첫 글자를 고르면 그 글자로 시작하는 낱말만 남고, 이제 둘째 글자부터만 보면 됩니다. $a^{-1}L$은 $L$이라는 사전에서 $a$로 시작하는 낱말만 남기고 맨 앞의 $a$를 지운 새 사전입니다. $w = a_1a_2 \cdots a_n$이 $L$에 있는지는 사전을 $a_1, a_2, \dots$로 차례로 좁혀 간 뒤, 마지막 사전에 빈 단어가 있는지 보면 알 수 있습니다. 이것이 (1)입니다.

언어가 무한할 때는 사전을 통째로 적을 수 없지만, 정규표현식으로 적혀 있으면 좁힌 사전도 정규표현식으로 적을 수 있습니다. (4)의 규칙이 그 일을 합니다. 곱의 규칙에 두 경우가 있는 까닭은 이렇습니다. $LM$의 단어가 $a$로 시작할 때, 그 $a$는 보통 $L$에서 가져온 앞 조각의 첫 글자입니다. 그런데 앞 조각이 $\varepsilon$일 수 있다면 $a$가 뒤 조각의 첫 글자일 수도 있습니다.

(5)는 오토마톤에서 보면 당연합니다. $u$를 읽고 나면 상태 $\hat{\delta}(q_0, u)$에 있고, 앞으로 무엇을 읽어야 받아들여지는지는 이 상태만으로 정해집니다. 상태가 유한 개이므로 "앞으로 읽을 수 있는 것"의 종류도 유한 개입니다.

## 증명

:::idea
$v \in a^{-1}L$을 $av \in L$로 풀고, $av$를 두 조각으로 나눌 때 첫 조각이 비어 있는지에 따라 경우를 나눈다. 별은 비어 있지 않은 첫 조각을 떼면 이어 붙이기와 같아진다.
:::

:::hint
$av = st$이고 $s \in L$, $t \in M$이라 합시다. $s \ne \varepsilon$이면 $s$의 첫 글자는 무엇일까요?
:::

:::hint
(iv)에는 언어와 언어의 연산의 (3)을 씁니다. $w \in L^{\star}$가 $\varepsilon$이 아니면 $\varepsilon$이 아닌 $L$의 단어로 시작한다고 볼 수 있습니다.
:::

:::proof
**(1)** $\varepsilon v = v$이므로 첫 등식이 성립한다. $x \in (uv)^{-1}L$인 것은 정확히 $uvx \in L$일 때, 곧 $vx \in u^{-1}L$일 때, 곧 $x \in v^{-1}(u^{-1}L)$일 때이다. $u\varepsilon = u$이므로 셋째 문장이 성립한다.

**(2)** (i) $av$는 길이가 $1$ 이상이므로 $\emptyset$이나 $\{\varepsilon\}$의 원소가 아니다. $av = a$인 것은 정확히 $v = \varepsilon$일 때이고, $av$의 첫 글자는 $a$이므로 $av \ne b$이다. (ii) $av$가 $L \cup M$, $L \cap M$, $\Sigma^* - L$의 원소라는 것을 각각 $L$과 $M$의 원소라는 것으로 풀면 된다.

(iii) $v \in (a^{-1}L)M$이면 $v = s't$, $as' \in L$, $t \in M$이므로 $av = (as')t \in LM$이다. $\varepsilon \in L$이고 $v \in a^{-1}M$이면 $av = \varepsilon(av) \in LM$이다. 거꾸로 $av = st$이고 $s \in L$, $t \in M$이라 하자. $s = \varepsilon$이면 $\varepsilon \in L$이고 $av = t \in M$이므로 $v \in a^{-1}M$이다. $s \ne \varepsilon$이면 [[string-of-symbols|기호열]]의 (4)(ii)에 의해 $s = cs'$이고 $c$는 $st = av$의 첫 글자이므로 $c = a$이다. 소거에 의해 $v = s't$이고 $s' \in a^{-1}L$이므로 $v \in (a^{-1}L)M$이다.

(iv) $v = s't$이고 $as' \in L$, $t \in L^{\star}$이면 $av = (as')t \in LL^{\star} \subseteq L^{\star}$이다([[laws-of-language-operations|언어 연산의 법칙]]의 (5)). 거꾸로 $av \in L^{\star}$이면 $av \ne \varepsilon$이므로 [[formal-language|언어와 언어의 연산]]의 (3)에 의해 $av = st$인 $s \in L - \{\varepsilon\}$과 $t \in L^{\star}$가 있다. (iii)에서와 같이 $s = as'$이고 $v = s't \in (a^{-1}L)L^{\star}$이다.

**(3)** $w \in L$이면 $w = \varepsilon$이거나 기호열의 (4)(ii)에 의해 $w = av$이고 $v \in a^{-1}L$이다. 거꾸로 $v \in a^{-1}L$이면 $av \in L$이다. 다른 글자 $a$, $b$에 대한 $\{a\}(a^{-1}L)$과 $\{b\}(b^{-1}L)$의 단어는 첫 글자가 다르고, 둘 다 $\varepsilon$을 갖지 않는다.

**(4)** $a$를 고정하면 이 등식들은 $Y = \operatorname{Rex}(\Sigma)$로 둔 [[regular-expression|정규표현식]]의 (3)의 꼴이므로 $D_a\alpha$가 하나로 정해진다. $\alpha\beta$에서의 값은 $\alpha$, $\beta$, $D_a\alpha$, $D_a\beta$로 정해지고, 두 경우는 $\alpha$로 갈린다. $L(D_a\alpha) = a^{-1}L(\alpha)$를 정규표현식의 (1)의 귀납법으로 보인다. $\mathbf{0}$, $\mathbf{1}$, 글자에서는 (2)(i)이다. $\alpha$와 $\beta$에서 성립하면 (2)(ii), (iii), (iv)에 의해
$$
\begin{aligned}
&L(D_a(\alpha + \beta)) \\
&\quad = a^{-1}L(\alpha) \cup a^{-1}L(\beta) \\
&\quad = a^{-1}L(\alpha + \beta), \\
&L(D_a(\alpha^{\star})) \\
&\quad = (a^{-1}L(\alpha))L(\alpha)^{\star} \\
&\quad = a^{-1}L(\alpha^{\star})
\end{aligned}
$$
이고, $\alpha\beta$에서는 $\varepsilon \in L(\alpha)$인지에 따라 (2)(iii)의 두 경우가 된다. 이제 $L(\alpha_i) = (a_1 \cdots a_i)^{-1}L(\alpha)$임이 $i$에 대한 귀납법과 (1)에서 나온다. $i = n$일 때 (1)의 셋째 문장에 의해 $w \in L(\alpha)$인 것은 정확히 $\varepsilon \in L(\alpha_n)$일 때이다.

**(5)** [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (1)에 의해 $\hat{\delta}(q_0, uv) = \hat{\delta}(\hat{\delta}(q_0, u), v)$이므로, $uv \in L(\mathcal{A})$인 것은 정확히 처음 상태가 $\hat{\delta}(q_0, u)$인 오토마톤이 $v$를 받아들일 때이다. $L = L(\mathcal{A})$이고 $q \in Q$마다 처음 상태를 $q$로 바꾼 오토마톤의 언어를 $L_q$라 하면 $\{u^{-1}L : u \in \Sigma^*\} \subseteq \{L_q : q \in Q\}$이고, [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 오른쪽은 원소가 $|Q|$개 이하인 유한집합이다.
:::

## 예시와 반례

:::example[글자를 지워 판정하기]
$\alpha = (ab + b)^{\star}a$이고 $aba$가 $L(\alpha)$의 원소인지 봅시다. 언어로 계산하면 한눈에 보입니다. $K = \{ab, b\}$라 하면 $L(\alpha) = K^{\star}\{a\}$입니다. $\varepsilon \in K^{\star}$이고 $a^{-1}K = \{b\}$, $b^{-1}K = \{\varepsilon\}$이므로
$$
\begin{aligned}
&a^{-1}(K^{\star}\{a\}) \\
&\quad = \{b\}K^{\star}\{a\} \cup \{\varepsilon\}, \\
&(ab)^{-1}(K^{\star}\{a\}) = K^{\star}\{a\}, \\
&(aba)^{-1}(K^{\star}\{a\}) \\
&\quad = \{b\}K^{\star}\{a\} \cup \{\varepsilon\}
\end{aligned}
$$
입니다. 마지막 언어에 $\varepsilon$이 있으므로 $aba \in L(\alpha)$입니다. 둘째 언어에는 $\varepsilon$이 없으므로 $ab \notin L(\alpha)$입니다. 단어 $ab$를 읽은 뒤의 언어가 처음과 같다는 것도 보입니다.
:::

:::example[빈 단어가 드는지 식에서 읽기]
$\varepsilon \in L(\alpha)$인지는 식을 따라 정해집니다. $\mathbf{1}$과 $\alpha^{\star}$에서는 언제나 들고, $\mathbf{0}$과 글자에서는 들지 않습니다. $\alpha + \beta$에서는 둘 가운데 하나라도 $\varepsilon$을 가질 때, $\alpha\beta$에서는 둘 다 가질 때 듭니다. 그래서 (4)의 판정은 식만 보고 할 수 있습니다.
:::

:::counterexample[곱의 규칙에서 둘째 항을 빼면]
$L = \{a\}^{\star}$, $M = \{b\}$이면 $b \in LM$이므로 $\varepsilon \in b^{-1}(LM)$입니다. 그런데 $b^{-1}L = \emptyset$이므로 $(b^{-1}L)M = \emptyset$입니다. $\varepsilon \in L$일 때 $b^{-1}M$을 더하지 않으면 틀립니다.
:::

:::counterexample[떼었다가 다시 붙이면 원래 언어가 아니다]
$\{a\}(a^{-1}L)$은 $L$의 단어 가운데 $a$로 시작하는 것 전체이고 $L$과 다를 수 있습니다. $L = \{a, b\}$이면 $a^{-1}L = \{\varepsilon\}$이고 $\{a\}(a^{-1}L) = \{a\}$입니다. 순서를 바꾼 $a^{-1}(\{a\}L)$은 늘 $L$입니다.
:::

## 확인 질문

:::check[길이가 짝수인 단어 전체의 언어 L 의 왼쪽 몫은 모두 몇 개일까요? 알파벳은 비어 있지 않다고 합시다]
둘입니다. $|u|$가 짝수이면 $uv \in L$인 것은 정확히 $|v|$가 짝수일 때이므로 $u^{-1}L = L$이고, $|u|$가 홀수이면 $u^{-1}L$은 길이가 홀수인 단어 전체입니다.
:::

:::check[왼쪽 몫이 유한 개라는 것으로 어떤 언어가 정규언어가 아님을 보일 수 있을까요?]
보일 수 있습니다. 왼쪽 몫이 무한히 많으면 (5)에 의해 정규언어가 아닙니다. 예를 들어 $L = \{a^nb^n : n \ge 0\}$에서 $(a^m)^{-1}L$에 드는, $b$로만 된 단어는 $b^m$ 하나입니다. $m$이 다르면 왼쪽 몫이 다르므로 무한히 많고, $L$은 정규언어가 아닙니다.
:::
