---
title: 히드라 정리
title_en: "The Hydra Theorem"
aliases: [히드라 게임, 히드라 싸움, hydra game, hydra battle, Kirby–Paris hydra]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "머리를 하나 자르면 그 아래 줄기가 여러 벌 새로 돋는 유한한 나무를 뿌리만 남을 때까지 자르는 놀이에서, 어떤 머리를 어떤 차례로 자르고 몇 벌이 돋아나든 유한 번에 끝난다는 것을 나무에 서수를 붙여 증명한다."
requires: [natural-sum-of-ordinals, epsilon-zero, powers-of-omega, self-pairing-set, order-type-in-a-hartogs-set, finite-ordinals-and-omega, ordinal-multiplication, well-ordered-set, finite-set, number-of-elements-is-unique, well-ordering-principle, mathematical-induction]
sources:
  - ref: afp-ordinals-goodstein-hydra
    loc: "lisp, encode, f, encode_f, d, h, Hydra_Battle.thy:21, 28, 32, 36, 39, 50"
    checked: original
    note: "출처는 나무를 리스프의 목록으로 나타내고, 언제나 정해진 한 머리를 자르는 함수 d 와 그것을 되풀이하는 h 가 끝난다는 것을 서수로 증명한다. 출처의 h 는 돋는 벌의 수를 한 번에 1 씩 키운다. 이 항목은 꼭짓점과 부모 함수로 나무를 적고, 어느 머리를 자르든, 몇 벌이 돋든 성립하는 것을 증명한다. 줄기 하나에 그 위의 서수를 지수로 하는 ω 의 거듭제곱을 붙여 자연합으로 더한다는 것은 출처의 encode 와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
유한집합과 원소의 개수 $|V|$는 [[finite-set|유한집합과 원소의 개수]]와 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 서수는 [[self-pairing-set|짝지을 수 있는 집합]] $\mathbb{N}$의 서수이고, 그 순서는 [[order-type-in-a-hartogs-set|순서형과 서수]], 유한집합 위의 자연합 $\natural_{i \in I}$는 [[natural-sum-of-ordinals|자연합]], $\varepsilon_0$은 [[epsilon-zero|ε₀]]의 것이다.

**히드라.** $V$가 유한집합, $r \in V$이고 $p : V - \{r\} \to V$가 함수라 하자. 모든 $v \in V$에 대하여, $v_0 = v$에서 시작해 $v_{i+1} = p(v_i)$로 옮겨 가는 일을 되풀이하면 유한 번에 $r$에 닿을 때 $T = (V, r, p)$를 **히드라**(hydra)라 한다. $V$의 원소를 꼭짓점, $r$을 뿌리, $p(v)$를 $v$의 부모라 하고, $p(w) = v$인 $w$를 $v$의 자식이라 한다. $v$의 자식 전체의 집합을 $C(v)$로 쓴다. $v$에서 $r$에 닿을 때까지 옮겨 가는 횟수를 $v$의 **깊이**라 한다. 뿌리가 아니고 자식이 없는 꼭짓점을 **머리**라 한다.

**동형.** 히드라 $(V, r, p)$와 $(V', r', p')$에 대하여, $\varphi(r) = r'$이고 모든 $v \in V - \{r\}$에서 $\varphi(p(v)) = p'(\varphi(v))$인 전단사 $\varphi : V \to V'$이 있으면 두 히드라가 **동형**이라 한다.

**자르기.** $h$가 $T$의 머리이고 $n \ge 0$이 정수일 때 $T[h; n] = (V', r', p')$을 다음과 같이 정한다.

- $p(h) = r$이면 $V' = V - \{h\}$, $r' = r$이고 $p'$은 $p$를 제한한 것이다.
- $a = p(h) \ne r$이면 $b = p(a)$라 하고, 부모로 옮겨 가는 일을 $0$번 이상 되풀이해 $a$에 닿는 꼭짓점 가운데 $h$가 아닌 것 전체를 $D$라 한다. $V' = \bigl((V - \{h\}) \times \{0\}\bigr) \cup \bigl(D \times \{1, \dots, n\}\bigr)$, $r' = (r, 0)$이고, $p'$은
  $$
  \begin{aligned}
  p'(v, 0) &= (p(v), 0) \quad (v \ne r), \\
  p'(v, i) &= (p(v), i) \\
  &\qquad (v \ne a,\ i \ge 1), \\
  p'(a, i) &= (b, 0) \quad (i \ge 1)
  \end{aligned}
  $$
  이다.

$T[h; n]$과 동형인 히드라를 $T$에서 **머리 $h$를 자르고 $n$벌이 돋은 것**이라 한다. 히드라 $T'$이 어떤 머리 $h$와 어떤 정수 $n \ge 0$에 대하여 이런 것이면 $T'$을 $T$를 **한 번 자른 것**이라 한다.

다음이 성립한다. $T = (V, r, p)$는 히드라이다.

1. (히드라의 서수) 모든 $v \in V$에서
   $$
   o_T(v) = \natural_{w \in C(v)}\, \omega^{o_T(w)}
   $$
   인 함수 $o_T : V \to H(\mathbb{N})$이 정확히 하나 있다. $o(T) = o_T(r)$로 쓴다. $o(T) \prec \varepsilon_0$이고, $o(T) = 0$인 것은 정확히 $V = \{r\}$일 때이다. 동형인 히드라의 서수는 같다.
2. (자르면 줄어든다) $h$가 $T$의 머리이고 $n \ge 0$이 정수이면 $T[h; n]$은 히드라이고 $o(T[h; n]) \prec o(T)$이다.
3. (히드라 정리) 모든 $k \ge 0$에서 $T_{k+1}$이 $T_k$를 한 번 자른 것인 히드라의 무한열 $T_0, T_1, T_2, \dots$은 없다. 곧 어느 머리를 어떤 차례로 자르든, 자를 때마다 몇 벌이 돋든, 자르는 일은 유한 번에 끝난다.
4. (끝나는 곳) $V \ne \{r\}$이면 $T$에 머리가 있다. 따라서 더 자를 수 없는 히드라는 뿌리만 남은 것이다.
:::

:::english
Finite sets and the number of elements $|V|$ are as in the entries cited above. Ordinals are ordinals of the self-pairing set $\mathbb{N}$. Their order, natural sums $\natural_{i \in I}$ over finite sets and $\varepsilon_0$ are as in the entries cited above.

Let $V$ be a finite set, $r \in V$ and $p : V - \{r\} \to V$ a function. Suppose that for every $v \in V$, starting from $v_0 = v$ and moving repeatedly to $v_{i+1} = p(v_i)$, one reaches $r$ after finitely many steps. Then $T = (V, r, p)$ is called a **hydra**. The elements of $V$ are the vertices, $r$ is the root, $p(v)$ is the parent of $v$, and a $w$ with $p(w) = v$ is a child of $v$. We write $C(v)$ for the set of all children of $v$. The number of moves from $v$ until $r$ is reached is the **depth** of $v$. A vertex other than the root without children is called a **head**.

Hydras $(V, r, p)$ and $(V', r', p')$ are **isomorphic** if there is a bijection $\varphi : V \to V'$ with $\varphi(r) = r'$ and $\varphi(p(v)) = p'(\varphi(v))$ for all $v \in V - \{r\}$.

For a head $h$ of $T$ and an integer $n \ge 0$, define $T[h; n] = (V', r', p')$ as follows.

- If $p(h) = r$, then $V' = V - \{h\}$, $r' = r$, and $p'$ is the restriction of $p$.
- If $a = p(h) \ne r$, put $b = p(a)$, and let $D$ be the set of all vertices other than $h$ from which $a$ is reached by zero or more moves to the parent. Then $V' = \bigl((V - \{h\}) \times \{0\}\bigr) \cup \bigl(D \times \{1, \dots, n\}\bigr)$, $r' = (r, 0)$, and
  $$
  \begin{aligned}
  p'(v, 0) &= (p(v), 0) \quad (v \ne r), \\
  p'(v, i) &= (p(v), i) \\
  &\qquad (v \ne a,\ i \ge 1), \\
  p'(a, i) &= (b, 0) \quad (i \ge 1).
  \end{aligned}
  $$

A hydra isomorphic to $T[h; n]$ is said to be obtained from $T$ by **cutting the head $h$ with $n$ copies growing**. If a hydra $T'$ is of this kind for some head $h$ and some integer $n \ge 0$, we say that $T'$ is obtained from $T$ by **one cut**.

The following hold for a hydra $T = (V, r, p)$.

1. (The ordinal of a hydra) There is exactly one function $o_T : V \to H(\mathbb{N})$ with
   $$
   o_T(v) = \natural_{w \in C(v)}\, \omega^{o_T(w)}
   $$
   for all $v \in V$. We write $o(T) = o_T(r)$. We have $o(T) \prec \varepsilon_0$, and $o(T) = 0$ exactly when $V = \{r\}$. Isomorphic hydras have the same ordinal.
2. (A cut decreases it) If $h$ is a head of $T$ and $n \ge 0$ is an integer, then $T[h; n]$ is a hydra and $o(T[h; n]) \prec o(T)$.
3. (The hydra theorem) There is no infinite sequence $T_0, T_1, T_2, \dots$ of hydras such that $T_{k+1}$ is obtained from $T_k$ by one cut for all $k \ge 0$. That is, whichever heads are cut in whatever order, and however many copies grow at each cut, the cutting ends after finitely many cuts.
4. (Where it ends) If $V \ne \{r\}$, then $T$ has a head. Hence a hydra that cannot be cut any more consists of the root alone.
:::

## 직관

히드라는 뿌리에서 위로 갈라져 올라가는 나무이고, 가지의 끝이 머리입니다. 머리 $h$를 자르면 $h$가 붙어 있던 꼭짓점 $a$에서 화가 난 히드라가 새로 자랍니다. $a$와 그 위에 남은 것 전체를 본뜬 것이, $a$가 붙어 있던 $b$에 $n$벌 더 돋습니다. 뿌리에 바로 붙은 머리를 자를 때만 아무것도 돋지 않습니다. 진술의 $T[h; n]$은 이 말을 꼭짓점의 이름까지 적은 것입니다. $(v, 0)$은 원래의 꼭짓점이고 $(v, i)$는 $i$번째로 돋은 것의 꼭짓점입니다.

머리의 수는 자를수록 늘 수 있습니다. 그래도 끝나는 까닭은 늘어나는 것이 모두 더 낮은 등급의 것이기 때문입니다. 자르기 전에 $b$에 붙은 가지 $a$의 무게가 $\omega^{\mu + 1}$이었다면, 자른 뒤에는 무게 $\omega^\mu$인 가지가 $n + 1$개입니다. $\omega^\mu$을 유한 개 모아도 $\omega^{\mu + 1}$에 못 미칩니다. $n$이 얼마이든 그렇습니다.

(3)은 끝나게 자르는 방법이 하나 있다는 말이 아니라, 어떻게 자르든 반드시 끝난다는 말입니다. 다만 몇 번 만에 끝나는지는 $n$을 어떻게 고르느냐에 따라 얼마든지 커질 수 있습니다.

히드라에서 부모 함수로 나무를 적는 방법은 그래프 이론의 [[parent-functions-and-spanning-trees|부모 함수와 생성 나무]]와 같은 생각입니다. 이 항목은 그래프의 말을 쓰지 않고 부모 함수만으로 씁니다.

## 증명

:::idea
꼭짓점의 서수를 위에서부터 정합니다. 자르기로 값이 바뀌는 꼭짓점은 $a$에서 뿌리까지 가는 길 위에만 있습니다. $a$의 값이 줄고, $b$에서는 $\omega^{o(a)}$ 하나가 그보다 작은 것 $n + 1$개로 바뀌며, 그 아래로는 줄어든 것이 뿌리까지 전해집니다.
:::

:::hint
$b$에 붙은 것이 $\omega^{o_T(a)}$ 하나에서 $\omega^\mu$ $n + 1$개로 바뀝니다. $\mu \prec o_T(a)$일 때 $\omega^\mu \cdot (n + 1)$과 $\omega^{o_T(a)}$를 비교해 보세요.
:::

:::proof
"자연합 (n)"은 [[natural-sum-of-ordinals|자연합]], "ω (n)"은 [[powers-of-omega|ω의 거듭제곱]]의 번호이다. $r$에서는 $p$가 정해지지 않으므로 부모로 옮겨 가는 일은 $r$에 닿으면 끝나고, 깊이는 하나로 정해진다. 뿌리의 깊이는 $0$이고 자식의 깊이는 부모의 깊이보다 $1$ 크다. $V$가 유한하므로 공집합이 아닌 꼭짓점의 집합에는 깊이가 가장 큰 원소가 있다([[well-ordering-principle|정렬 원리]]의 4).

**4의 증명.** $V \ne \{r\}$이면 깊이가 가장 큰 꼭짓점 $h$의 깊이는 $1$ 이상이므로 $h \ne r$이다. $h$에 자식이 있으면 그 깊이가 더 크므로 $h$에는 자식이 없다. 곧 $h$는 머리이다.

**1의 증명.** (하나뿐이다) $o$와 $o'$이 식을 만족하고 다르다고 하자. $o(v) \ne o'(v)$인 $v$ 가운데 깊이가 가장 큰 것을 잡으면 $v$의 자식에서는 두 함수가 같으므로 식에 의해 $o(v) = o'(v)$가 되어 모순이다.

(있다) 함수 $u : V \to H(\mathbb{N})$에 대하여 함수 $\Phi(u) : V \to H(\mathbb{N})$을 $\Phi(u)(v) = \natural_{w \in C(v)}\, \omega^{u(w)}$로 정한다. $o_0$을 모든 값이 $0$인 함수라 하고 $o_{i+1} = \Phi(o_i)$로 두자. 깊이의 최댓값을 $N$이라 하자. $0 \le i \le N + 1$이고 $v$의 깊이가 $N - i$보다 크면 $o_i(v) = o_{i+1}(v)$라는 것을 $i$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $i = 0$이면 그런 $v$가 없다. $i$에서 성립하고 $v$의 깊이가 $N - i - 1$보다 크면 $v$의 자식의 깊이는 $N - i$보다 크므로 자식에서 $o_i$와 $o_{i+1}$이 같고, 따라서 $o_{i+1}(v) = o_{i+2}(v)$이다. $i = N + 1$로 두면 모든 $v$에서 $o_{N+1}(v) = o_{N+2}(v) = \Phi(o_{N+1})(v)$이므로 $o_{N+1}$이 식을 만족한다.

(값) $\varepsilon_0 \preceq o_T(v)$인 $v$가 있으면 그 가운데 깊이가 가장 큰 것을 잡자. 자식 $w$에서는 $o_T(w) \prec \varepsilon_0$이므로 $\omega^{o_T(w)} \prec \omega^{\varepsilon_0} = \varepsilon_0$이고([[epsilon-zero|ε₀]]의 (4)와 (2)), 자연합 (5)의 (v)에 의해 $o_T(v) \prec \omega^{\varepsilon_0} = \varepsilon_0$이 되어 모순이다. 따라서 모든 값이 $\varepsilon_0$보다 작다.

$V = \{r\}$이면 $C(r) = \emptyset$이므로 $o(T) = 0$이다. $V \ne \{r\}$이면 깊이가 $1$ 이상인 꼭짓점에서 뿌리로 가는 길의 마지막에서 둘째 꼭짓점이 $r$의 자식이다. 이것을 $w$라 하면 자연합 (5)의 (i)과 (2)에 의해 $0 \prec \omega^{o_T(w)} \preceq o(T)$이다.

(동형) $\varphi$가 $T$에서 $T'$으로의 동형을 주는 전단사이면 $\varphi$는 $C(v)$를 $C(\varphi(v))$로 옮기는 전단사를 준다. 자연합 (5)의 (ii)에 의해 $v$를 $o_{T'}(\varphi(v))$로 보내는 함수는 $T$에서 식을 만족하므로 $o_T$와 같다. $\varphi(r) = r'$이므로 $o(T) = o(T')$이다.

**2의 증명.** $h$에는 자식이 없으므로 $h$는 다른 꼭짓점의 부모가 아니고, $o_T(h) = 0$이므로 $\omega^{o_T(h)} = 1$이다.

*$p(h) = r$인 경우.* $p$의 값은 $h$가 아니므로 $T' = T[h; n]$은 히드라이다. $v \in V - \{h, r\}$의 자식은 $T$와 $T'$에서 같다. $r$이 아닌 곳에서 $o_T$와 같고 $r$에서 $\nu = \natural_{w \in C(r) - \{h\}}\, \omega^{o_T(w)}$인 함수가 $T'$에서 식을 만족하므로 이것이 $o_{T'}$이다. 자연합 (5)의 (i)과 (2)에 의해 $o(T) = 1 \mathbin{\natural} \nu \succ \nu = o(T')$이다.

*$a = p(h) \ne r$인 경우.* $T' = T[h; n]$이라 하자. $V'$은 유한집합이다. $a \in D$이고, $v \in D$이며 $v \ne a$이면 $v$에서 $a$까지 한 번 이상 옮겨 가므로 $p(v)$도 $a$에 닿고, $p(v) \ne h$이다. 곧 $p(v) \in D$이다. $b \ne h$이므로 $p'$은 $V' - \{r'\}$에서 $V'$으로의 함수로 정해진다. $(v, 0)$에서 옮겨 가면 $T$에서와 같이 $(r, 0)$에 닿고, $i \ge 1$이고 $v \in D$이면 $(v, i)$에서 유한 번에 $(a, i)$에 닿은 다음 $(b, 0)$으로 가서 $(r, 0)$에 닿는다. 따라서 $T'$은 히드라이다.

$a$에서 옮겨 가며 만나는 꼭짓점을 차례로 $a_0 = a, a_1 = b, \dots, a_l = r$이라 하고($l \ge 1$) $P = \{a_0, \dots, a_l\}$이라 하자. $P$의 원소의 깊이는 $a$의 깊이 이하이고, $D - \{a\}$의 원소의 깊이는 $a$의 깊이보다 크다. $P$에 속하지 않는 꼭짓점의 자식은 $P$에 속하지 않는다. $w \in P$이면 $w = r$이거나 $p(w) \in P$이기 때문이다.

(가) $v \in V - \{h\}$이고 $v \notin P$이면 $o_{T'}(v, 0) = o_T(v)$이다. $i \ge 1$이고 $v \in D - \{a\}$이면 $o_{T'}(v, i) = o_T(v)$이다. 실제로 이것이 거짓인 $v$ 가운데 $T$에서의 깊이가 가장 큰 것을 잡자. $v \notin P$이므로 $v \ne a$, $v \ne b$이다. $p(h) = a$이므로 $h$는 $v$의 자식이 아니고, $T'$에서 $(v, i)$의 자식은 $w \in C(v)$에 대한 $(w, i)$ 전체이다($v \in D - \{a\}$이면 $w \in D$이고 깊이를 보면 $w \ne a$이다). $w \notin P$이고 $w$의 깊이가 $v$보다 크므로 $o_{T'}(w, i) = o_T(w)$이고, 자연합 (5)의 (ii)와 식에 의해 $o_{T'}(v, i) = o_T(v)$가 되어 모순이다.

(나) $\mu = \natural_{w \in C(a) - \{h\}}\, \omega^{o_T(w)}$라 하자. $0 \le i \le n$이면 $T'$에서 $(a, i)$의 자식은 $w \in C(a) - \{h\}$에 대한 $(w, i)$ 전체이고, 이 $w$는 $P$에 속하지 않고 $D - \{a\}$에 속한다. (가)에 의해 $o_{T'}(a, i) = \mu$이다. 한편 자연합 (5)의 (i)과 (2)에 의해 $o_T(a) = 1 \mathbin{\natural} \mu \succ \mu$이다.

(다) $b$를 보자. $\nu = \natural_{w \in C(b) - \{a\}}\, \omega^{o_T(w)}$라 하면 $o_T(b) = \omega^{o_T(a)} \mathbin{\natural} \nu$이다. $h$는 $b$의 자식이 아니다. $T'$에서 $(b, 0)$의 자식은 $w \in C(b) - \{a\}$에 대한 $(w, 0)$과 $(a, 0), (a, 1), \dots, (a, n)$이다. $b$의 자식 가운데 $P$에 속하는 것은 $a$뿐이므로 앞의 것에는 (가)를 쓸 수 있다. $(a, i)$를 하나씩 떼면 자연합 (5)의 (i), (ii), (iv)와 결합법칙 (1), 그리고 (나)에 의해
$$
o_{T'}(b, 0) = \bigl(\omega^\mu \cdot (n + 1)\bigr) \mathbin{\natural} \nu
$$
이다. $\mu \prec o_T(a)$이므로 ω (4)에 의해 $\omega^\mu \cdot (n + 1) \prec \omega^{o_T(a)}$이고, 자연합 (1)과 (2)에 의해 $o_{T'}(b, 0) \prec o_T(b)$이다.

(라) $1 \le i < l$이고 $o_{T'}(a_i, 0) \prec o_T(a_i)$라 하자. $a_{i+1}$의 자식 가운데 $P$에 속하는 것은 $a_i$뿐이고, $h$는 $a_{i+1}$의 자식이 아니다. $T'$에서 $(a_{i+1}, 0)$의 자식은 $w \in C(a_{i+1})$에 대한 $(w, 0)$ 전체이다. $w \ne a_i$이면 (가)에 의해 $\omega^{o_{T'}(w, 0)} = \omega^{o_T(w)}$이고, $w = a_i$이면 $\omega^{o_{T'}(a_i, 0)} \prec \omega^{o_T(a_i)}$이다. 자연합 (5)의 (iii)에 의해 $o_{T'}(a_{i+1}, 0) \prec o_T(a_{i+1})$이다. (다)에서 시작해 이것을 되풀이하면 $a_l = r$에서 $o(T') \prec o(T)$이다.

**3의 증명.** 그런 무한열이 있다고 하자. (2)와 (1)의 동형에 관한 문장에 의해 모든 $k \ge 0$에서 $o(T_{k+1}) \prec o(T_k)$이다. $\{o(T_k) : k \ge 0\}$은 [[well-ordered-set|정렬집합]] $H(\mathbb{N})$의 공집합이 아닌 부분집합이므로 최소 원소 $o(T_K)$가 있다. 그러나 $o(T_{K+1}) \prec o(T_K)$이므로 모순이다.
:::

## 예시와 반례

:::example[가지 하나]
뿌리 $r$ 위에 $a$, 그 위에 머리 $h$가 있는 히드라를 봅시다. $o_T(h) = 0$, $o_T(a) = 1$이므로 $o(T) = \omega$입니다. $h$를 자르고 $n$벌이 돋으면 뿌리에 머리 $n + 1$개가 바로 붙은 히드라이고 서수는 $n + 1$입니다. 이제 자를 때마다 머리가 하나씩 줄어 모두 $n + 2$번 만에 끝납니다. 처음에 $n$을 얼마로 고르느냐에 따라 횟수가 달라지므로, 이 히드라를 자르는 횟수를 미리 하나의 수로 묶을 수는 없습니다.
:::

:::example[어느 머리를 자르는가]
꼭짓점이 $0, 1, 2, 3, 4, 5$이고 뿌리가 $0$이며 $p(1) = 0$, $p(2) = 1$, $p(3) = 1$, $p(4) = 2$, $p(5) = 0$인 히드라를 봅시다. 머리는 $3, 4, 5$입니다. 꼭짓점 $4, 3, 5$의 값은 $0$이고 $2$의 값은 $1$이므로 $1$의 값은 $\omega + 1$이고 $o(T) = \omega^{\omega + 1} + 1$입니다. $n = 2$로 한 번 자르면 다음과 같습니다.

- 머리 $5$를 자르면 뿌리에 붙은 것이므로 돋는 것이 없고 서수는 $\omega^{\omega + 1}$, 꼭짓점은 $5$개입니다.
- 머리 $3$을 자르면 $1$의 값이 $\omega$가 되고 같은 것이 두 벌 더 돋아 서수는 $\omega^\omega \cdot 3 + 1$, 꼭짓점은 $11$개입니다.
- 머리 $4$를 자르면 $2$의 자식이 없어지고 $2$가 두 벌 더 돋습니다. $1$의 자식은 머리 넷이므로 서수는 $\omega^4 + 1$, 꼭짓점은 $7$개입니다.

셋 모두 $\omega^{\omega + 1} + 1$보다 작습니다.
:::

:::example[돋지 않으면]
늘 $n = 0$으로 자르면 꼭짓점이 한 번에 하나씩 줄어 $|V| - 1$번 만에 끝납니다. 이것은 서수 없이도 보입니다. (3)은 돋는 수를 상대가 마음대로 정해도 끝난다는 말이므로 이것보다 강합니다.
:::

:::counterexample[꼭짓점의 수로는 증명할 수 없다]
위의 둘째 예에서 머리 $3$을 자르면 꼭짓점이 $6$개에서 $11$개로 늡니다. 자를 때마다 줄어드는 자연수로 꼭짓점의 수나 머리의 수를 쓸 수는 없습니다. 머리도 $3$개에서 $4$개로 늡니다.
:::

## 확인 질문

:::check[서수가 $\omega^\omega$인 히드라는 어떤 모양인가?]
뿌리에 자식이 하나 있고 그 값이 $\omega$입니다. 값이 $\omega = \omega^1$인 꼭짓점의 자식은 값이 $1$인 것 하나이고, 값이 $1$인 꼭짓점의 자식은 머리 하나입니다. 곧 뿌리에서 위로 한 줄로 세 꼭짓점이 이어진 것입니다.
:::

:::check[머리를 잘랐을 때 $h$의 부모 $a$에 다른 자식이 없으면 무엇이 돋는가?]
$D = \{a\}$이므로 $a$ 하나만 본뜬 머리가 $b$에 $n$개 더 돋습니다. $a$ 자신도 자식이 없어져 머리가 되므로 $b$에는 새 머리가 모두 $n + 1$개 생깁니다.
:::
