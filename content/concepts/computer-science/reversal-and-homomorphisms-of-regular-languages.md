---
title: 정규언어의 뒤집기와 준동형
title_en: Reversal and Homomorphisms of Regular Languages
aliases: [단어 뒤집기, 뒤집은 언어, 단어의 준동형, 준동형의 역상, reversal of a language, word homomorphism, inverse homomorphism]
kind: theorem
field: computer-science
msc: ["68Q45", "68R15"]
level: undergrad
summary: 언어의 단어를 모두 뒤집은 언어, 글자마다 단어를 하나씩 정해 바꾸어 쓰는 준동형의 상과 역상이 정규언어를 정규언어로 옮긴다는 것을 보인다. 뒤집기는 전이의 방향을 바꾸고, 역상은 글자 하나 대신 그 글자의 값인 단어를 읽으며, 상은 값인 단어를 한 글자씩 읽는 길을 끼워 넣어 얻는다.
requires: [epsilon-transitions, subset-construction, nondeterministic-finite-automaton, deterministic-finite-automaton, formal-language, string-of-symbols, monoid, free-monoid, image-and-preimage, image-of-finite-set, double-counting, finite-set, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "2절, p.6, Exercise 8; 6절, p.14, Exercise 25"
    checked: original
    note: "(2)는 출처의 연습문제이다. 출처는 정규표현식을 배운 뒤 6절 Exercise 25(p.14)에서 정규표현식으로도 보이게 한다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/NFA.lean:365 (reverse), 398 (mem_accepts_reverse), 414 (isRegular_reverse_iff); DFA.lean:191 (comap), 212 (accepts_comap)"
    checked: original
    note: "(2)는 isRegular_reverse_iff 이다. accepts_comap 은 글자를 글자로 옮기는 함수의 역상이고, (3)은 글자를 단어로 옮기는 준동형까지 다룬다."
  - ref: coq-reglang
    loc: "dfa.v:281 (dfa_preim), 295 (preim_regular); regexp.v:447 (im_regular), 486 (regular_rev)"
    checked: original
    note: "(2)는 regular_rev, (3)은 preim_regular, (4)는 im_regular 에 해당한다. (3)의 오토마톤은 dfa_preim 과 같다. (2)와 (4)에서 형식화는 정규표현식을 뒤집거나 글자를 그 값으로 바꾸어 보이고, 이 항목은 오토마톤으로 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
단어, 언어, 끝부분은 [[formal-language|언어와 언어의 연산]]의 것이고 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이다. 모노이드 준동형은 [[monoid|모노이드]]의 것이고, $\Sigma^*$는 [[free-monoid|기호열의 모노이드]]의 (1)에 의해 이어 붙이기로 모노이드이다. $\Sigma$와 $\Gamma$가 알파벳이라 하자.

**뒤집기.** 길이가 $n$인 단어 $w \in \Sigma^*$에 대하여 $1 \le i \le n$에서의 값이 $w(n + 1 - i)$인 길이 $n$인 단어를 $\operatorname{rev}(w)$로 쓰고 $w$를 **뒤집은 단어**(reversal)라 한다. 곧 $\operatorname{rev}(a_1 a_2 \cdots a_n) = a_n \cdots a_2 a_1$이다. 언어 $L \subseteq \Sigma^*$에 대하여 $\operatorname{rev}(L) = \{\operatorname{rev}(w) : w \in L\}$이다.

**단어의 준동형.** $h : \Sigma^* \to \Gamma^*$가 모노이드 준동형이라 하자. 곧 모든 $u, v \in \Sigma^*$에서 $h(uv) = h(u)h(v)$이고 $h(\varepsilon) = \varepsilon$이다. 기호열의 모노이드의 (2)에 의해 이런 $h$는 글자마다 값 $h(a) \in \Gamma^*$를 마음대로 정하면 하나로 정해지고, $h(a_1 \cdots a_n) = h(a_1) \cdots h(a_n)$이다. $h(a) = \varepsilon$인 글자가 있어도 된다. $L \subseteq \Sigma^*$, $M \subseteq \Gamma^*$에 대하여 $h(L)$은 [[image-and-preimage|상]], $h^{-1}(M)$은 역상이다.

1. (뒤집기의 계산) $u, v, w \in \Sigma^*$이고 $a \in \Sigma$이면 $\operatorname{rev}(\varepsilon) = \varepsilon$, $\operatorname{rev}(a) = a$, $\operatorname{rev}(uv) = \operatorname{rev}(v)\operatorname{rev}(u)$이고 $\operatorname{rev}(\operatorname{rev}(w)) = w$이다.
2. (뒤집은 언어) $L \subseteq \Sigma^*$가 정규언어인 것은 정확히 $\operatorname{rev}(L)$이 정규언어일 때이다.
3. (준동형의 역상) $M$이 $\Gamma$ 위의 정규언어이면 $h^{-1}(M)$은 $\Sigma$ 위의 정규언어이다. $M$을 받아들이는 결정적 유한 오토마톤의 상태가 $n$개이면 $h^{-1}(M)$을 받아들이는 상태가 $n$개인 결정적 유한 오토마톤이 있다.
4. (준동형의 상) $L$이 $\Sigma$ 위의 정규언어이면 $h(L)$은 $\Gamma$ 위의 정규언어이다.
:::

:::english
Words, languages and suffixes are as in "languages and operations on languages", and regular languages are as in "deterministic finite automaton". Monoid homomorphisms are as in "monoid", and by (1) of "the free monoid" $\Sigma^*$ is a monoid under concatenation. Let $\Sigma$ and $\Gamma$ be alphabets.

**Reversal.** For a word $w \in \Sigma^*$ of length $n$, the word of length $n$ whose value at $1 \le i \le n$ is $w(n + 1 - i)$ is written $\operatorname{rev}(w)$ and called the **reversal** of $w$. Thus $\operatorname{rev}(a_1 a_2 \cdots a_n) = a_n \cdots a_2 a_1$. For a language $L \subseteq \Sigma^*$ put $\operatorname{rev}(L) = \{\operatorname{rev}(w) : w \in L\}$.

**Homomorphisms of words.** Let $h : \Sigma^* \to \Gamma^*$ be a monoid homomorphism, that is, $h(uv) = h(u)h(v)$ for all $u, v \in \Sigma^*$ and $h(\varepsilon) = \varepsilon$. By (2) of "the free monoid", such an $h$ is determined uniquely by choosing arbitrary values $h(a) \in \Gamma^*$ for the letters, and $h(a_1 \cdots a_n) = h(a_1) \cdots h(a_n)$. There may be letters with $h(a) = \varepsilon$. For $L \subseteq \Sigma^*$ and $M \subseteq \Gamma^*$, $h(L)$ is the image and $h^{-1}(M)$ is the preimage.

1. (Computing with reversal) If $u, v, w \in \Sigma^*$ and $a \in \Sigma$, then $\operatorname{rev}(\varepsilon) = \varepsilon$, $\operatorname{rev}(a) = a$, $\operatorname{rev}(uv) = \operatorname{rev}(v)\operatorname{rev}(u)$ and $\operatorname{rev}(\operatorname{rev}(w)) = w$.
2. (Reversed languages) $L \subseteq \Sigma^*$ is regular exactly when $\operatorname{rev}(L)$ is regular.
3. (Preimages under homomorphisms) If $M$ is a regular language over $\Gamma$, then $h^{-1}(M)$ is a regular language over $\Sigma$. If $M$ is accepted by a deterministic finite automaton with $n$ states, then $h^{-1}(M)$ is accepted by a deterministic finite automaton with $n$ states.
4. (Images under homomorphisms) If $L$ is a regular language over $\Sigma$, then $h(L)$ is a regular language over $\Gamma$.
:::

## 직관

전이표를 화살표가 그려진 지도로 생각하면, 단어를 읽는 것은 처음 상태에서 끝 상태까지 화살표를 따라가며 글자를 줍는 일입니다. 같은 길을 거꾸로 걸으면 글자를 반대 순서로 줍습니다. 그러므로 화살표를 모두 뒤집고 처음과 끝을 바꾸면 뒤집은 언어를 알아봅니다. 결정적 오토마톤의 화살표를 뒤집으면 한 상태에서 같은 글자로 나가는 화살표가 여럿이거나 없을 수 있습니다. 비결정적 오토마톤을 배워 둔 덕을 여기서 봅니다.

준동형은 글자마다 정해진 단어로 바꾸어 쓰는 규칙입니다. 모스 부호처럼 글자 하나를 점과 선 몇 개로 바꾸는 것을 떠올리면 됩니다. 역상을 알아볼 때는 글자 $a$를 읽으면 바꾸어 쓴 $h(a)$를 $M$의 기계에 통째로 읽힙니다. 상을 알아볼 때는 거꾸로, 바꾸어 쓴 글을 받아 원래 글자가 무엇이었는지 짐작해야 합니다. 짐작한 글자의 $h(a)$ 가운데 아직 읽지 않은 부분을 기억해 두고 한 글자씩 맞춰 나갑니다.

## 증명

:::idea
(2)와 (4)는 비결정적인 기계로, (3)은 결정적인 기계로 만든다. (4)의 상태는 "원래 기계의 상태"와 "$h(a)$에서 아직 읽지 않은 끝부분"의 순서쌍이다.
:::

:::hint
(3)의 새 전이함수는 $\delta'(q, a) = \hat{\delta}(q, h(a))$입니다. $\hat{\delta}'$이 $\hat{\delta}$와 어떤 관계인지 짧은 단어로 확인해 봅시다.
:::

:::hint
(4)에서 읽지 않은 부분이 $\varepsilon$일 때만 다음 글자를 짐작하게 합니다. 짐작은 글자를 읽지 않는 이동이므로 ε-이동입니다.
:::

:::proof
**(1)** 앞의 두 등식은 정의이다. $|u| = m$, $|v| = n$이라 하자. $\operatorname{rev}(uv)$와 $\operatorname{rev}(v)\operatorname{rev}(u)$의 길이는 모두 $m + n$이다. $1 \le i \le n$이면 $m + n + 1 - i > m$이므로 $(uv)(m + n + 1 - i) = v(n + 1 - i) = \operatorname{rev}(v)(i)$이고, $n < i \le m + n$이면 $m + n + 1 - i \le m$이므로 $(uv)(m + n + 1 - i) = u(m + 1 - (i - n)) = \operatorname{rev}(u)(i - n)$이다. 두 값이 $\operatorname{rev}(v)\operatorname{rev}(u)$의 $i$에서의 값과 같으므로 [[string-of-symbols|기호열]]의 (1)에 의해 두 단어는 같다. 또 $n + 1 - (n + 1 - i) = i$이므로 두 번 뒤집으면 처음 단어이다.

**(2)** $L$이 정규언어이면 [[subset-construction|부분집합 구성]]의 (3)에 의해 $L = L(\mathcal{N})$인 비결정적 유한 오토마톤 $\mathcal{N} = (Q, \Sigma, E, I, F)$가 있다. $E^{-} = \{(q, a, p) : (p, a, q) \in E\}$로 두고 $\mathcal{N}^{-} = (Q, \Sigma, E^{-}, F, I)$라 하자. $p_0, p_1, \dots, p_n$이 $\mathcal{N}$에서 $a_1 \cdots a_n$을 읽는 달림인 것은 정확히 $p_n, \dots, p_1, p_0$이 $\mathcal{N}^{-}$에서 $a_n \cdots a_1$을 읽는 달림일 때이다. 처음과 끝도 서로 바뀌므로 $L(\mathcal{N}^{-}) = \operatorname{rev}(L)$이고, 이것은 정규언어이다. 거꾸로 $\operatorname{rev}(L)$이 정규언어이면 지금 보인 것과 (1)에 의해 $\operatorname{rev}(\operatorname{rev}(L)) = L$이 정규언어이다.

**(3)** $M = L(\mathcal{A})$, $\mathcal{A} = (Q, \Gamma, \delta, q_0, F)$라 하고 $q \in Q$, $a \in \Sigma$에서 $\delta'(q, a) = \hat{\delta}(q, h(a))$로 둔다. $s(w) = \hat{\delta}(q_0, h(w))$라 하면 $s(\varepsilon) = \hat{\delta}(q_0, \varepsilon) = q_0$이고, [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (1)에 의해
$$
\begin{aligned}
s(wa) &= \hat{\delta}(q_0, h(w)h(a)) \\
&= \hat{\delta}(s(w), h(a)) = \delta'(s(w), a)
\end{aligned}
$$
이다. 같은 항목의 (5)에 의해 $(Q, \Sigma, \delta', q_0, F)$의 언어는 $\hat{\delta}(q_0, h(w)) \in F$인 $w$ 전체, 곧 $h(w) \in M$인 $w$ 전체이다.

**(4)** $L = L(\mathcal{N})$이고 $\mathcal{N} = (Q, \Sigma, E, I, F)$가 비결정적 유한 오토마톤이라 하자. $U$를 $\varepsilon$과, 글자 $a \in \Sigma$마다 $h(a)$의 끝부분 전체로 된 $\Gamma$ 위의 언어라 한다. $\{h(a) : a \in \Sigma\}$는 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이므로 [[formal-language|언어와 언어의 연산]]의 (2)(iii)에 의해 길이가 어떤 $N$ 이하이고, 끝부분의 길이도 $N$ 이하이므로 $U$는 유한집합이다. $c \in \Gamma$이고 $cu \in U$이면 $u \in U$이다($u$는 $cu$의 끝부분이고, 끝부분의 끝부분은 끝부분이다). ε-이동이 있는 유한 오토마톤 $\mathcal{M} = (Q \times U, \Gamma, E', D, I \times \{\varepsilon\}, F \times \{\varepsilon\})$을
$$
\begin{aligned}
E' &= \{((q, cu), c, (q, u)) : \\
&\qquad q \in Q,\ c \in \Gamma,\ cu \in U\}, \\
D &= \{((p, \varepsilon), (q, h(a))) : \\
&\qquad (p, a, q) \in E\}
\end{aligned}
$$
로 정한다. $Q \times U$는 [[double-counting|두 가지로 세기]]의 (4)에 의해 유한집합이다. $\mathcal{N}$에서 $w$를 읽는 달림의 관계를 $R_w$로 쓴다. $\mathcal{M}$에서 다음 두 가지를 보인다.

(가) $(p, q) \in R_w$이면 $h(w)$를 읽는 $(p, \varepsilon)$에서 $(q, \varepsilon)$으로의 달림이 있다. $w$에 대한 귀납법으로 보인다. $w = \varepsilon$이면 $p = q$이고 걸음이 없는 달림이다. $(p, q) \in R_{wa}$이면 [[nondeterministic-finite-automaton|비결정적 유한 오토마톤]]의 (1)에 의해 $(p, r) \in R_w$, $(r, a, q) \in E$인 $r$이 있다. $h(w)$를 읽어 $(r, \varepsilon)$에 가고, ε-이동으로 $(q, h(a))$에 간 뒤, $E'$의 전이로 $h(a)$를 한 글자씩 읽으면 $(q, \varepsilon)$에 닿는다. 읽은 단어는 $h(w)h(a) = h(wa)$이다.

(나) $u \in U$이고 $v \in \Gamma^*$를 읽는 $(p, u)$에서 $(q, \varepsilon)$으로의 달림이 있으면, $v = u\,h(w)$이고 $(p, q) \in R_w$인 $w \in \Sigma^*$가 있다. 걸음의 수 $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $m = 0$이면 $p = q$, $u = \varepsilon$, $v = \varepsilon$이므로 $w = \varepsilon$으로 된다. $m$에서 성립하고 걸음의 수가 $m + 1$이라 하자. 첫 걸음이 $E'$의 전이이면 $u = cu'$이고 이 걸음은 $c$를 읽어 $(p, u')$에 간다. 나머지 달림이 읽는 단어를 $v'$이라 하면 귀납 가정에 의해 $v' = u'h(w)$, $(p, q) \in R_w$인 $w$가 있고 $v = cv' = u\,h(w)$이다. 첫 걸음이 ε-이동이면 $u = \varepsilon$이고 $(p, a, p') \in E$인 $a$, $p'$으로 $(p', h(a))$에 간다. 나머지 달림도 $v$를 읽으므로 귀납 가정에 의해 $v = h(a)h(w')$, $(p', q) \in R_{w'}$인 $w'$이 있다. $w = aw'$이면 $v = h(w) = u\,h(w)$이고 $(p, q) \in R_w$이다.

(나)에서 $u = \varepsilon$으로 두고 (가)와 합치면, $v \in L(\mathcal{M})$인 것은 정확히 $v = h(w)$이고 $(p, q) \in R_w$인 $w$와 $p \in I$, $q \in F$가 있을 때, 곧 $v \in h(L)$일 때이다. [[epsilon-transitions|ε-이동의 제거]]의 (3)에 의해 $h(L)$은 정규언어이다.
:::

## 예시와 반례

:::example[뒤집기를 표로 보기]
$L$이 $a$로 시작하는 $\{a, b\}$ 위의 단어 전체라 합시다. 상태 $0, 1$, 전이 $(0, a, 1)$, $(1, a, 1)$, $(1, b, 1)$, $I = \{0\}$, $F = \{1\}$로 받아들입니다. 뒤집으면 전이가 $(1, a, 0)$, $(1, a, 1)$, $(1, b, 1)$이고 처음 상태가 $1$, 끝 상태가 $0$입니다. $1$에서 $a$를 읽을 때 갈 곳이 둘입니다. 이것은 $a$로 끝나는 단어 전체를 받아들이고, 그것이 $\operatorname{rev}(L)$입니다.
:::

:::example[글자를 지우는 준동형]
$\Sigma = \{a, b\}$, $\Gamma = \{a\}$이고 $h(a) = a$, $h(b) = \varepsilon$이라 합시다. $h$는 $b$를 모두 지웁니다. $h(abba) = aa$입니다. $h^{-1}(\{aa\})$는 $a$가 정확히 두 번 나오는 단어 전체이고 무한집합입니다. 유한 언어의 역상이 무한할 수 있지만 (3)에 의해 정규언어입니다. $h(\{ab\}^{\star}) = \{a\}^{\star}$입니다.
:::

:::counterexample[상과 역상은 서로를 되돌리지 않는다]
위의 $h$에서 $L = \{ab\}$이면 $h(L) = \{a\}$이고 $h^{-1}(h(L))$은 $a$가 정확히 한 번 나오는 단어 전체여서 $L$보다 큽니다. $\Gamma = \{a, b\}$이고 $h(a) = h(b) = aa$라 하면 $M = \{a, aa\}$에서 $h(h^{-1}(M)) = \{aa\}$이고 $M$보다 작습니다. 일반적으로 $L \subseteq h^{-1}(h(L))$과 $h(h^{-1}(M)) \subseteq M$만 성립합니다.
:::

:::counterexample[글자마다 아무 때나 다르게 바꾸는 규칙은 준동형이 아니다]
"첫 글자만 $b$로 바꾼다"는 규칙 $g$는 $g(a) = b$, $g(aa) = ba$이므로 $g(aa) \ne g(a)g(a) = bb$입니다. 준동형은 글자가 어느 자리에 있든 같은 단어로 바꿉니다.
:::

## 확인 질문

:::check[뒤집어도 그대로인 단어로만 된 언어의 뒤집기는 무엇일까요?]
자기 자신입니다. 모든 $w \in L$에서 $\operatorname{rev}(w) = w$이면 $\operatorname{rev}(L) = L$입니다. 거꾸로는 아닙니다. $L = \{ab, ba\}$는 $\operatorname{rev}(L) = L$이지만 두 단어는 모두 뒤집으면 달라집니다.
:::

:::check[이진 표기를 오른쪽 끝 숫자부터 읽어도 3 의 배수인지 유한 오토마톤으로 알 수 있을까요?]
알 수 있습니다. 왼쪽부터 읽어 $3$의 배수를 알아보는 언어가 정규언어이고, 오른쪽부터 읽는 것은 뒤집은 단어를 읽는 것이므로 (2)에 의해 정규언어입니다.
:::
