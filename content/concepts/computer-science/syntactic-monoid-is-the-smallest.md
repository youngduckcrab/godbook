---
title: 구문 모노이드의 최소성
title_en: Minimality of the Syntactic Monoid
aliases: [언어를 알아보는 가장 작은 모노이드, 최소 오토마톤의 전이 모노이드, 정규언어의 구문 모노이드 판정, minimality of the syntactic monoid, syntactic monoid of a regular language]
kind: theorem
field: computer-science
msc: ["68Q70", "68Q45", "20M35"]
level: undergrad
summary: 언어를 알아보는 전사 준동형은 모두 구문 모노이드로 가는 준동형을 정확히 하나 거쳐 간다. 그래서 구문 모노이드는 그 언어를 알아보는 모노이드 가운데 가장 작다. 언어가 정규언어인 것은 정확히 구문 모노이드가 유한할 때이고, 그때 구문 모노이드는 최소 오토마톤의 전이 모노이드와 같다.
requires: [syntactic-monoid, transition-monoid, left-quotient-of-a-language, recognition-by-a-finite-monoid, minimal-automaton, myhill-nerode-theorem, nerode-equivalence, monoid, binary-operation, function-composition, injective-surjective-bijective, image-of-finite-set, subset-of-finite-set, examples-of-finite-automata, formal-language]
proof: full
sources:
  - ref: bojanczyk-languages-finite-semigroups
    loc: "1.1절, pp.9–10, Theorem 1.7과 그 증명; p.11, Exercise 12, Exercise 13"
    checked: original
    note: "(1)은 Theorem 1.7 이고 증명도 같다. (3)은 Exercise 13, 전사라는 가정을 뺄 수 없다는 것은 Exercise 12 이다. 출처는 두 문제를 풀지 않으므로 (3)의 증명과 반례는 이 항목에서 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 언어에서 구문 모노이드와 단어의 개수를 셈해 맞추고 곱과 합성의 순서를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\sim_L$, $\operatorname{Syn}(L)$, 구문 준동형 $h_L$은 [[syntactic-monoid|구문 모노이드]]의 것이고, 언어를 알아본다는 말은 [[recognition-by-a-finite-monoid|유한 모노이드로 언어 알아보기]]의 것이다. $T(\mathcal{A})$와 $\delta_w$는 [[transition-monoid|전이 모노이드]]의 것이며, 왼쪽 몫 전체의 집합 $\mathcal{Q}_L$과 왼쪽 몫 오토마톤 $\mathcal{A}_L$은 [[nerode-equivalence|언어가 정하는 동치관계]]와 [[myhill-nerode-theorem|마이힐–네로드 정리]]의 것이다. $\Sigma$가 알파벳이고 $L \subseteq \Sigma^*$라 하자.

1. (전사 준동형은 구문 모노이드를 거친다) $M$이 [[monoid|모노이드]]이고 $g : \Sigma^* \to M$이 $L$을 알아보는 전사인 모노이드 준동형이면, $f \circ g = h_L$인 모노이드 준동형 $f : M \to \operatorname{Syn}(L)$이 정확히 하나 있다. $f$는 전사이다.
2. (가장 작은 모노이드) $L$이 정규언어인 것은 정확히 $\operatorname{Syn}(L)$이 유한집합일 때이다. $M$이 $L$을 알아보는 유한 모노이드이면 $|\operatorname{Syn}(L)| \le |M|$이다.
3. (최소 오토마톤의 전이 모노이드) $L$이 정규언어이면, 모든 $w \in \Sigma^*$에서 $\delta_w$를 $h_L(w)$로 보내는 모노이드 동형사상 $T(\mathcal{A}_L) \to \operatorname{Syn}(L)$이 있다. 여기서 $\delta_w$는 $\mathcal{A}_L$의 것이다.
4. (크기의 비교) $L$이 정규언어이고 $n = |\mathcal{Q}_L|$이면 $n \le |\operatorname{Syn}(L)| \le n^n$이다.
:::

:::english
$\sim_L$, $\operatorname{Syn}(L)$ and the syntactic homomorphism $h_L$ are as in "syntactic monoid", and recognizing a language is as in "recognizing a language by a finite monoid". $T(\mathcal{A})$ and $\delta_w$ are as in "transition monoid"; the set $\mathcal{Q}_L$ of all left quotients and the left quotient automaton $\mathcal{A}_L$ are as in "the equivalence relation of a language" and "Myhill–Nerode theorem". Let $\Sigma$ be an alphabet and $L \subseteq \Sigma^*$.

1. (Surjective homomorphisms factor through the syntactic monoid) If $M$ is a monoid and $g : \Sigma^* \to M$ is a surjective monoid homomorphism recognizing $L$, then there is exactly one monoid homomorphism $f : M \to \operatorname{Syn}(L)$ with $f \circ g = h_L$. It is surjective.
2. (The smallest monoid) $L$ is regular exactly when $\operatorname{Syn}(L)$ is a finite set. If $M$ is a finite monoid recognizing $L$, then $|\operatorname{Syn}(L)| \le |M|$.
3. (The transition monoid of the minimal automaton) If $L$ is regular, there is a monoid isomorphism $T(\mathcal{A}_L) \to \operatorname{Syn}(L)$ sending $\delta_w$ to $h_L(w)$ for every $w \in \Sigma^*$. Here $\delta_w$ is that of $\mathcal{A}_L$.
4. (Comparison of sizes) If $L$ is regular and $n = |\mathcal{Q}_L|$, then $n \le |\operatorname{Syn}(L)| \le n^n$.
:::

## 직관

마이힐–네로드 정리에서 언어를 받아들이는 오토마톤은 모두 왼쪽 몫 오토마톤으로 줄어들었습니다. 여기서도 같은 일이 일어납니다. $L$을 알아보는 준동형 $g$가 두 단어에 같은 값을 주면, 앞뒤에 무엇을 붙여도 값이 같으므로 두 단어는 구문 합동입니다. 곧 $g$는 구문 준동형이 구별하는 것을 모두 구별하고, 더 구별할 수도 있습니다. 더 구별한 것을 합치는 함수가 $f$입니다.

(3)은 구문 모노이드를 손으로 구하는 방법입니다. 최소 오토마톤을 구한 뒤, 단어마다 상태의 표를 적어 서로 다른 표를 모으면 됩니다. 짧은 단어부터 차례로 적다가 새 표가 나오지 않으면 끝입니다. 이미 나온 표에 글자를 하나 더 붙인 것이 모두 이미 나온 표이면, 더 긴 단어의 표도 그 안에 있기 때문입니다.

## 증명

:::idea
$g(u) = g(v)$이면 $u \sim_L v$이다. 그래서 $f(g(u)) = h_L(u)$로 정할 수 있고, $g$가 전사이므로 $f$가 $M$ 전체에서 정해진다.
:::

:::hint
(2)에서 $g$가 전사가 아니면 $M$을 $g$의 상으로 바꾸어 봅시다.
:::

:::hint
(3)에서는 $\mathcal{A}_L$의 $\delta_u$와 $\delta_v$가 같은 것이 $u \sim_L v$와 같은지, $\delta_w(x^{-1}L) = (xw)^{-1}L$을 써서 봅시다.
:::

:::proof
**(1)** $g(u) = g(v)$라 하자. 모든 $x, y \in \Sigma^*$에서 $g(xuy) = g(x)g(u)g(y) = g(xvy)$이고 $g$가 $L$을 알아보므로, 유한 모노이드로 언어 알아보기의 (1)에 의해 $xuy \in L$과 $xvy \in L$은 함께 성립하거나 함께 성립하지 않는다. 따라서 $u \sim_L v$이고 $h_L(u) = h_L(v)$이다. 이것을 (가)라 하자.

$g$가 전사이므로 $m \in M$마다 $g(u) = m$인 $u$가 있고, (가)에 의해 $h_L(u)$는 그런 $u$ 모두에서 같다. 따라서 $f = \{(g(u), h_L(u)) : u \in \Sigma^*\}$는 $M$에서 $\operatorname{Syn}(L)$로의 함수이고 $f \circ g = h_L$이다. $m = g(u)$, $m' = g(v)$이면
$$
\begin{aligned}
f(mm') &= f(g(uv)) \\
&= h_L(uv) = h_L(u)h_L(v) \\
&= f(m)f(m')
\end{aligned}
$$
이고 $f(e_M) = f(g(\varepsilon)) = h_L(\varepsilon)$은 항등원이므로 $f$는 준동형이다. $h_L$이 전사이므로 $f$도 전사이다. $f' \circ g = h_L$이면 $m = g(u)$에서 $f'(m) = h_L(u) = f(m)$이므로 $f' = f$이다.

**(2)** $g : \Sigma^* \to M$이 유한 모노이드 $M$으로 $L$을 알아본다고 하자. $M_0 = g(\Sigma^*)$은 $e_M = g(\varepsilon)$을 원소로 갖고 $g(u)g(v) = g(uv)$이므로 곱에 대하여 닫혀 있다. [[binary-operation|이항연산]]의 (3)에 의해 $M_0$은 제한한 연산으로 항등원이 $e_M$인 모노이드이고, 공역을 $M_0$으로 바꾼 $g$는 전사 준동형이며 유한 모노이드로 언어 알아보기의 (1)에 의해 $L$을 알아본다. (1)의 전사 $M_0 \to \operatorname{Syn}(L)$과 [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $\operatorname{Syn}(L)$은 유한집합이고 $|\operatorname{Syn}(L)| \le |M_0| \le |M|$이다. 마지막 부등식은 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)이다.

$L$이 정규언어이면 전이 모노이드의 (3)에 의해 $L$을 알아보는 유한 모노이드가 있으므로 $\operatorname{Syn}(L)$은 유한집합이다. 거꾸로 $\operatorname{Syn}(L)$이 유한집합이면 $h_L$이 $L$을 알아보므로 유한 모노이드로 언어 알아보기의 (2)에 의해 $L$은 정규언어이다.

**(3)** 전이 모노이드의 (2)에 의해 $w$에 $\delta_w$를 대응시키는 함수는 $\Sigma^*$에서 $T(\mathcal{A}_L)$로의 전사 준동형이고 $L(\mathcal{A}_L) = L$을 알아본다. (1)에 의해 $f(\delta_w) = h_L(w)$인 전사 준동형 $f : T(\mathcal{A}_L) \to \operatorname{Syn}(L)$이 있다. $f$가 단사임을 보인다. $h_L(u) = h_L(v)$라 하면 $u \sim_L v$이다. $\mathcal{A}_L$의 상태는 $x^{-1}L$ 꼴이고, 마이힐–네로드 정리의 (2)와 [[left-quotient-of-a-language|왼쪽 몫 언어]]의 (1)에 의해
$$
\begin{aligned}
\delta_u(x^{-1}L) &= u^{-1}(x^{-1}L) \\
&= (xu)^{-1}L
\end{aligned}
$$
이다. 구문 모노이드의 (3)에 의해 $xu \equiv_L xv$이므로 $(xu)^{-1}L = (xv)^{-1}L$이고 $\delta_u(x^{-1}L) = \delta_v(x^{-1}L)$이다. 따라서 $\delta_u = \delta_v$이다.

**(4)** (3)과 전이 모노이드의 (3)에 의해 $|\operatorname{Syn}(L)| = |T(\mathcal{A}_L)| \le n^n$이다. 구문 모노이드의 (3)에 의해 $u \sim_L v$이면 $u^{-1}L = v^{-1}L$이므로 $[u]$를 $u^{-1}L$로 보내는 함수 $\operatorname{Syn}(L) \to \mathcal{Q}_L$이 있고 전사이다. 유한집합의 상의 (4)에 의해 $n \le |\operatorname{Syn}(L)|$이다.
:::

## 예시와 반례

:::example[구문 모노이드의 크기]
$\Sigma = \{a, b\}$ 위의 몇 언어에서 최소 오토마톤의 상태의 수와 구문 모노이드의 원소의 수를 (3)으로 구한 것입니다.

| 언어 | 상태 | 원소 |
|---|---|---|
| $a$가 짝수 번 나오는 단어 | $2$ | $2$ |
| $a$로 끝나는 단어 | $2$ | $3$ |
| $bb$를 품지 않는 단어 | $3$ | $6$ |
| $aba$를 품는 단어 | $4$ | $12$ |

셋째 줄은 [[transition-monoid|전이 모노이드]]의 예시에서 구한 여섯 함수입니다. 그 오토마톤의 상태 $0$, $1$, $2$는 모두 도달 가능하고, $2$에서는 아무것도 받아들이지 않으며 $0$과 $1$은 $b$가 구별하므로 [[minimal-automaton|최소 오토마톤]]입니다. 첫 줄은 (4)의 왼쪽 부등식이 등식인 예입니다.
:::

:::counterexample[최소가 아닌 오토마톤의 전이 모노이드]
$\Sigma = \{a\}$ 위에서 길이를 $4$로 나눈 나머지를 상태로 삼고 $0$과 $2$를 끝 상태로 하면 길이가 짝수인 단어 전체를 받아들입니다. 이 오토마톤의 전이 모노이드의 원소는 $\delta_\varepsilon, \delta_a, \delta_{aa}, \delta_{aaa}$로 $4$개이지만 구문 모노이드의 원소는 $2$개입니다. (3)에서 $\mathcal{A}_L$을 같은 언어의 아무 오토마톤으로 바꿀 수 없습니다.
:::

:::counterexample[전사가 아니면 준동형이 하나가 아닐 수 있다]
$\Sigma = \{a\}$이고 $L = \{\varepsilon\}$이라 합시다. $\operatorname{Syn}(L) = \{[\varepsilon], [a]\}$는 정수의 곱셈으로 본 $\{1, 0\}$과 같은 모노이드이고, $[a]$가 $0$에 해당합니다. $M = \{1, 0\} \times \{1, 0\}$에 성분마다 곱하는 연산을 주고 $g(a) = (0, 1)$로 정하면 $g$는 $L$을 알아보지만 $(1, 0)$은 $g$의 값이 아닙니다. $(s, t)$를 $s$로 보내는 함수와 $st$로 보내는 함수는 둘 다 $\{1, 0\}$으로의 준동형이고 $g(a)$에서 둘 다 $0$이지만, $(1, 0)$에서 값이 $1$과 $0$으로 다릅니다.
:::

## 확인 질문

:::check[구문 모노이드의 원소가 7 개인 언어를 원소가 5 개인 모노이드로 알아볼 수 있을까요?]
없습니다. (2)에 의해 $L$을 알아보는 유한 모노이드의 원소는 $|\operatorname{Syn}(L)| = 7$개 이상입니다.
:::

:::check[상태가 3 개인 오토마톤으로 받아들일 수 있는 언어의 구문 모노이드는 원소가 많아야 몇 개일까요?]
$27$개입니다. 왼쪽 몫의 개수 $n$은 $3$ 이하이므로 (4)에 의해 원소는 $n^n \le 27$개 이하입니다.
:::
