---
title: 부분선형 범함수에 눌린 연장
title_en: Extensions Dominated by a Sublinear Functional
aliases: [부분선형 한–바나흐 정리, 부분선형 범함수에 눌리는 범함수의 연장, 한–바나흐 정리의 부분선형 꼴, Hahn–Banach theorem for sublinear functionals, dominated extension theorem]
kind: theorem
field: functional-analysis
msc: ["46A22", "46B26", "03E25"]
level: grad
summary: 실벡터공간의 부분공간에서 부분선형 범함수에 눌리는 선형범함수를, 정렬할 수 있는 집합이 보태 주는 만큼 눌린 채로 연장한다. 한 벡터를 보탤 때 쓸 수 있는 값은 닫힌 구간이고 늘 그 오른쪽 끝을 쓰면 초한 재귀로 연장이 정해진다. 정렬 가분 노름공간에서는 전체까지 연장되고 한 벡터에서 나올 수 있는 값을 모두 구한다.
requires: [sublinear-functional-and-seminorm, well-orderably-separable-space, normed-space, bounded-linear-operator, extension-from-a-dense-subspace, banach-space, orthogonal-decomposition-of-a-hilbert-space, vector-space-over-a-field, span-and-independence-over-a-field, linear-maps-over-a-field, well-ordered-set, transfinite-recursion-theorem, transfinite-induction, upper-bound-and-supremum, infimum-exists, dense-subset, closed-set, continuity-criteria]
proof: full
sources:
  - ref: karagila-zornian-functional-analysis
    loc: "4.1 Extending linear functionals, Theorem 47 과 증명 (pp.21–22), Theorem 52 와 증명 (p.24)"
    checked: original
    note: "(1)은 Theorem 47 이고 증명의 길이 같다. 출처는 닫힌 구간에서 값을 아무것이나 잡는다. Theorem 52 의 증명은 조밀한 열의 점을 차례로 보태면서 값을 늘 구간의 최댓값으로 정한다. (2)와 (4)는 같은 선택을 정렬 순서를 따라 되풀이한 것이다. 같은 절의 Theorem 48 은 아무 실벡터공간에서의 연장을 소 아이디얼 정리에서 얻는다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2절, Proposition 2.0.1 의 (1) (p.3)과 증명 (1) (p.4), Proposition 2.0.2 (p.4)"
    checked: original
    note: "가분인 경우의 증명을 적고, 2.0.2 에서 정렬된 조밀한 부분집합이 있으면 같은 증명이 통한다고 말한다. 출처의 증명은 구간의 왼쪽 끝을 쓴다. 출처는 노름을 지키는 연장만 다루고, 이 항목은 부분선형 범함수에 눌린 연장을 다룬다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "RieszExtension.step, exists_extension_of_le_sublinear, Analysis/Convex/Cone/Extension.lean:65, 159"
    checked: original
    note: "부분선형 범함수에 눌린 연장을 볼록뿔의 연장 정리에서 끌어내는 형식 증명이다. 정렬 가분을 가정하지 않고 초른의 보조정리를 쓴다."
  - ref: arcozzi-functional-analysis
    loc: "3.2 The Hahn-Banach Theorem and some of its consequences, Theorem 3.4 와 증명 (pp.58–59), 그 뒤의 문단과 Exercise 3.2 (p.59)"
    checked: original
    note: "볼록 범함수에 눌린 연장을 한 벡터를 보태는 단계와 초른의 보조정리로 증명한다. 그 뒤의 문단은 가분 바나흐 공간에서 노름으로 누를 때 초른의 보조정리가 필요 없다고 적고, Exercise 3.2 는 조밀한 열에서 아직 들지 않은 첫 점을 차례로 보태어 연장을 만들게 한다. (4)는 그 차례를 정렬 순서로 바꾼 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
부분선형 범함수는 [[sublinear-functional-and-seminorm|부분선형 범함수와 반노름]], 정렬 가분과 정렬된 조밀한 집합은 [[well-orderably-separable-space|정렬 가분 공간]], 정렬 순서는 [[well-ordered-set|정렬집합]]의 것이다. 부분집합의 생성 $\operatorname{span}_{\mathbb{R}} S$는 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 것이고, $S = \emptyset$이면 $\{0_V\}$이다.

$V$가 $\mathbb{R}$ 위의 벡터공간, $p : V \to \mathbb{R}$가 부분선형 범함수, $M$이 $V$의 부분공간이고 $f : M \to \mathbb{R}$가 선형이며 모든 $m \in M$에서 $f(m) \le p(m)$이라 하자. $M$을 포함하는 부분공간 $N$ 위의 선형범함수 $g : N \to \mathbb{R}$가 $g|_M = f$이고 모든 $x \in N$에서 $g(x) \le p(x)$이면 $g$를 $N$ 위의 **$p$에 눌린 연장**(extension dominated by $p$)이라 한다. 다음이 성립한다.

1. (벡터 하나를 보태기) $v \in V$이면
   $$
   \begin{aligned}
   \alpha(v) &= \sup_{m \in M} \bigl(f(m) - p(m - v)\bigr), \\
   \beta(v) &= \inf_{m \in M} \bigl(p(m + v) - f(m)\bigr)
   \end{aligned}
   $$
   는 실수이고 $\alpha(v) \le \beta(v)$이다. $v \in M$이면 $\alpha(v) = \beta(v) = f(v)$이다. $v \notin M$이면 실수 $s$에 대하여 $g(v) = s$인 $M + \mathbb{R}v$ 위의 $p$에 눌린 연장 $g$가 있는 것은 정확히 $\alpha(v) \le s \le \beta(v)$일 때이고, 그런 $g$는 $s$마다 하나이다.
2. (정렬된 집합을 보태기) $S \subseteq V$이고 $\preceq$가 $S$ 위의 정렬 순서라 하자. $a \in S$에 대하여 $M_a = M + \operatorname{span}_{\mathbb{R}} \{b \in S : b \prec a\}$로 둔다. $M + \operatorname{span}_{\mathbb{R}} S$ 위의 $p$에 눌린 연장 $g$로서 모든 $a \in S$에서
   $$
   g(a) = \inf_{w \in M_a} \bigl(p(w + a) - g(w)\bigr)
   $$
   인 것이 정확히 하나 있다.
3. (벡터공간 전체) 정렬할 수 있는 $S \subseteq V$가 있어 $V = M + \operatorname{span}_{\mathbb{R}} S$이면 $V$ 위의 $p$에 눌린 연장이 있다. 특히 $V$를 정렬할 수 있으면 그렇다.
4. (정렬 가분 노름공간) $V$가 $\mathbb{R}$ 위의 정렬 가분 노름공간이고, 실수 $c \ge 0$이 모든 $x \in V$에서 $p(x) \le c\,\lVert x \rVert_V$를 만족한다고 하자. 그러면 $V$ 위의 $p$에 눌린 연장 $F$가 있고, 그런 $F$는 모두 $|F(x)| \le c\,\lVert x \rVert_V$를 만족하므로 유계이다. $V$의 정렬된 조밀한 집합 $(D, \preceq)$를 하나 정하면, 그것과 $p$, $M$, $f$로 정해지는 $F$가 있다.
5. (나올 수 있는 값) (3)이나 (4)의 가정에서 $v \in V$이면
   $$
   \begin{aligned}
   &\{F(v) : F \text{는 } V \text{ 위의} \\
   &\qquad p \text{에 눌린 연장}\} \\
   &\quad = [\alpha(v), \beta(v)]
   \end{aligned}
   $$
   이다. 특히 $M = \{0_V\}$이면 이 집합은 $[-p(-v), p(v)]$이다.
6. (가분인 경우) $V$가 $\mathbb{R}$ 위의 가분 노름공간이고 $p$가 (4)의 부등식을 만족하면 (4)와 (5)가 아무 가정 없이 성립한다.
:::

:::english
Sublinear functionals, well-orderably separable spaces, well-ordered dense sets and well-orders are as in their entries. The span $\operatorname{span}_{\mathbb{R}} S$ of a subset is as in the entry on orthogonal decomposition, and equals $\{0_V\}$ when $S = \emptyset$.

Let $V$ be a vector space over $\mathbb{R}$, $p : V \to \mathbb{R}$ a sublinear functional, $M$ a subspace of $V$, and $f : M \to \mathbb{R}$ linear with $f(m) \le p(m)$ for all $m \in M$. If $N$ is a subspace containing $M$ and $g : N \to \mathbb{R}$ is linear with $g|_M = f$ and $g(x) \le p(x)$ for all $x \in N$, we call $g$ an **extension dominated by $p$** on $N$. The following hold.

1. (Adding one vector) For $v \in V$,
   $$
   \begin{aligned}
   \alpha(v) &= \sup_{m \in M} \bigl(f(m) - p(m - v)\bigr), \\
   \beta(v) &= \inf_{m \in M} \bigl(p(m + v) - f(m)\bigr)
   \end{aligned}
   $$
   are real numbers and $\alpha(v) \le \beta(v)$. If $v \in M$, then $\alpha(v) = \beta(v) = f(v)$. If $v \notin M$, then for a real number $s$ there is an extension $g$ on $M + \mathbb{R}v$ dominated by $p$ with $g(v) = s$ exactly when $\alpha(v) \le s \le \beta(v)$, and there is only one such $g$ for each $s$.
2. (Adding a well-ordered set) Let $S \subseteq V$ and let $\preceq$ be a well-order on $S$. For $a \in S$ put $M_a = M + \operatorname{span}_{\mathbb{R}} \{b \in S : b \prec a\}$. There is exactly one extension $g$ on $M + \operatorname{span}_{\mathbb{R}} S$ dominated by $p$ such that for all $a \in S$
   $$
   g(a) = \inf_{w \in M_a} \bigl(p(w + a) - g(w)\bigr).
   $$
3. (The whole vector space) If $V = M + \operatorname{span}_{\mathbb{R}} S$ for some well-orderable $S \subseteq V$, then there is an extension on $V$ dominated by $p$. In particular, this is so if $V$ is well-orderable.
4. (Well-orderably separable normed spaces) Let $V$ be a well-orderably separable normed space over $\mathbb{R}$ and let the real number $c \ge 0$ satisfy $p(x) \le c\,\lVert x \rVert_V$ for all $x \in V$. Then there is an extension $F$ on $V$ dominated by $p$, and every such $F$ satisfies $|F(x)| \le c\,\lVert x \rVert_V$ and hence is bounded. Once a well-ordered dense set $(D, \preceq)$ of $V$ is fixed, there is such an $F$ determined by it together with $p$, $M$ and $f$.
5. (Possible values) Under the hypotheses of (3) or (4), for $v \in V$,
   $$
   \begin{aligned}
   &\{F(v) : F \text{ is an extension on } V \\
   &\qquad \text{dominated by } p\} \\
   &\quad = [\alpha(v), \beta(v)].
   \end{aligned}
   $$
   In particular, if $M = \{0_V\}$, this set is $[-p(-v), p(v)]$.
6. (The separable case) If $V$ is a separable normed space over $\mathbb{R}$ and $p$ satisfies the inequality in (4), then (4) and (5) hold without any further assumption.
:::

## 직관

앞 강의의 [[hahn-banach-theorem|한–바나흐 정리]]는 노름에 눌린 범함수를 연장했습니다. 노름은 공처럼 대칭인 모양만 잽니다. 볼록집합 두 개를 가르거나 수열의 극한을 흉내 내려면, 한쪽으로만 막아 주는 비대칭인 자가 필요합니다. 그래서 노름 자리에 부분선형 범함수를 놓습니다.

벡터 $v$ 하나를 보탤 때 정할 것은 $F(v)$라는 수 하나뿐입니다. 이미 정해진 값들은 저마다 "이보다 작으면 안 된다", "이보다 크면 안 된다"는 요구를 합니다. 아래쪽 요구 가운데 가장 센 것이 $\alpha(v)$, 위쪽 요구 가운데 가장 센 것이 $\beta(v)$이고, 삼각부등식 덕분에 둘은 서로 엇갈리지 않습니다. 남는 구간 안에서는 무엇을 골라도 됩니다.

무한히 많은 벡터를 보탤 때는 "무엇을 골라도 된다"가 오히려 곤란합니다. 매번 고를 수 있다는 것과 끝까지 고른 결과가 있다는 것은 다른 말이기 때문입니다. 그래서 늘 구간의 오른쪽 끝을 쓰기로 약속합니다. 보태는 차례는 정렬 순서가 정해 줍니다. 그러면 고를 것이 남지 않고 재귀가 범함수를 하나로 정합니다.

(5)는 연장이 얼마나 자유로운지를 말합니다. 한 벡터만 놓고 보면 (1)의 구간에 드는 값은 모두 실제로 나옵니다. 그 벡터를 맨 먼저 보태면 되기 때문입니다.

## 증명

:::idea
벡터 하나를 보탤 때의 구간을 구하고, 늘 오른쪽 끝을 쓰기로 하여 초한 재귀로 값을 정한다. 노름공간에서는 조밀한 부분공간까지 연장한 뒤 연속으로 마저 연장한다.
:::

:::hint
$m_1, m_2 \in M$일 때 $f(m_1) + f(m_2) = f(m_1 + m_2)$를 $p(m_1 - v)$와 $p(m_2 + v)$로 눌러 보라.
:::

:::hint
(2)에서 재귀가 값을 정하려면 앞의 값들로 정해지는 눌린 연장이 있어야 한다. 그런 연장이 없을 때의 값은 $0$으로 두고, 그런 경우가 일어나지 않음을 귀납법으로 보인다.
:::

:::proof
**(1).** $m_1, m_2 \in M$이면
$$
\begin{aligned}
&f(m_1) + f(m_2) = f(m_1 + m_2) \\
&\quad \le p\bigl((m_1 - v) + (m_2 + v)\bigr) \\
&\quad \le p(m_1 - v) + p(m_2 + v)
\end{aligned}
$$
이므로 $f(m_1) - p(m_1 - v) \le p(m_2 + v) - f(m_2)$이다. 따라서 왼쪽 수들의 상한 $\alpha(v)$와 오른쪽 수들의 하한 $\beta(v)$가 실수이고 $\alpha(v) \le \beta(v)$이다. $v \in M$이면 $m = v$에서 $\alpha(v) \ge f(v) - p(0_V) = f(v)$이고 $m = -v$에서 $\beta(v) \le p(0_V) - f(-v) = f(v)$이므로 세 수가 같다.

$v \notin M$이라 하자. $M + \mathbb{R}v$의 벡터는 $m + tv$($m \in M$, $t \in \mathbb{R}$)로 한 가지로 적히므로, $g|_M = f$, $g(v) = s$인 선형범함수는 $g(m + tv) = f(m) + ts$ 하나이다. $t = 0$이면 $g(m) = f(m) \le p(m)$이다. $t > 0$이면 $m' = t^{-1}m$으로 둘 때 $g(m + tv) \le p(m + tv)$는 $t$로 나누어
$$
s \le p(m' + v) - f(m')
$$
와 같은 말이다. $t < 0$이면 $u = -t$, $m' = u^{-1}m$으로 둘 때 $f(m') - s \le p(m' - v)$, 곧
$$
f(m') - p(m' - v) \le s
$$
와 같은 말이다. $m'$은 $M$의 모든 벡터가 될 수 있으므로 $g$가 $p$에 눌리는 것은 정확히 $\alpha(v) \le s \le \beta(v)$일 때이다.

**(2).** $T \subseteq S$가 $S$의 시작 마디이고 $h : T \to \mathbb{R}$가 함수라 하자. $M + \operatorname{span}_{\mathbb{R}} T$ 위의 $p$에 눌린 연장으로서 모든 $b \in T$에서 값이 $h(b)$인 것은 많아야 하나이다. 그런 것이 있으면 $h$가 *좋다*고 하고 그 연장을 $g_h$라 쓴다.

*재귀.* 함수 $G$를 다음과 같이 정한다. $h$가 좋고 $T \ne S$이면 $a = \min(S - T)$라 할 때 $T = \{b \in S : b \prec a\}$이고
$$
G(h) = \inf_{w \in M_a} \bigl(p(w + a) - g_h(w)\bigr)
$$
로 둔다. 이 수는 (1)을 $M_a$와 $g_h$에 쓴 $\beta(a)$이므로 실수이다. 그 밖의 경우에는 $G(h) = 0$으로 둔다. [[transfinite-recursion-theorem|초한 재귀 정리]]에 의해 모든 $a \in S$에서 $\theta(a) = G(\theta|_{\{b \in S : b \prec a\}})$인 함수 $\theta : S \to \mathbb{R}$가 있다.

*한 걸음.* $a \in S$이고 $\theta|_{\{b : b \prec a\}}$가 좋다고 하자. 그 연장을 $g_a : M_a \to \mathbb{R}$라 하고 $M_a^{+} = M_a + \mathbb{R}a$로 둔다. $\theta(a)$는 $M_a$와 $g_a$에 대한 $\beta(a)$이므로 (1)에 의해, $a \notin M_a$이면 $g_a$를 연장하고 $a$에서 값이 $\theta(a)$인 $M_a^{+}$ 위의 $p$에 눌린 연장이 있다. $a \in M_a$이면 $\theta(a) = g_a(a)$이므로 $g_a$가 그런 것이다. 어느 경우든 $\theta|_{\{b : b \preceq a\}}$는 좋다. 그 연장을 $g_a^{+} : M_a^{+} \to \mathbb{R}$라 한다.

*붙이기.* $T$가 $S$의 시작 마디이고 모든 $b \in T$에서 $\theta|_{\{b' : b' \prec b\}}$가 좋다고 하자. 그러면 $\theta|_T$는 좋다. $T = \emptyset$이면 $f$가 그 연장이다. $T \ne \emptyset$이라 하자. $T$의 유한 개의 원소 가운데 $\preceq$로 가장 큰 것을 보면 $M + \operatorname{span}_{\mathbb{R}} T = \bigcup \{M_b^{+} : b \in T\}$이고, $b \prec b'$이면 $M_b^{+} \subseteq M_{b'}^{+}$이며 연장이 많아야 하나이므로 $g_{b'}^{+}$를 $M_b^{+}$로 제한하면 $g_b^{+}$이다. 따라서 모든 $g_b^{+}$를 함께 연장하는 함수 $g$가 $M + \operatorname{span}_{\mathbb{R}} T$에서 정해진다. 두 벡터는 어떤 $M_b^{+}$에 함께 들므로 $g$는 선형이고 $p$에 눌린다.

*귀납.* 이제 모든 $a \in S$에서 $\theta|_{\{b : b \prec a\}}$가 좋다는 것을 [[transfinite-induction|초한 귀납법]]의 (1)로 보인다. 모든 $b \prec a$에서 그렇다면 $T = \{b : b \prec a\}$에 "붙이기"를 쓰면 된다. 마지막으로 $T = S$에 "붙이기"를 쓰면 $\theta$가 좋다. $g = g_\theta$는 $M + \operatorname{span}_{\mathbb{R}} S$ 위의 $p$에 눌린 연장이고, $g|_{M_a} = g_a$이므로 $g(a) = \theta(a) = \inf_{w \in M_a}(p(w + a) - g(w))$이다.

*하나뿐이다.* $g$와 $g'$이 모두 진술의 조건을 만족하고 $g \ne g'$이라 하자. 두 함수는 $M$에서 같으므로 $g(a) \ne g'(a)$인 $a \in S$가 있고, 그런 $a$ 가운데 가장 작은 것을 잡으면 $g$와 $g'$은 $M_a$에서 같다. 그러면 조건의 식에서 $g(a) = g'(a)$이므로 모순이다.

**(3).** $S$ 위의 정렬 순서를 하나 잡고 (2)를 쓴다. $V$를 정렬할 수 있으면 $S = V$로 둔다.

**(4).** $F$가 $V$ 위의 $p$에 눌린 연장이면 부분선형 범함수와 반노름의 (3)의 (i)에 의해 $F(x) \le p(x) \le c\,\lVert x \rVert_V$이고 $F(x) \ge -p(-x) \ge -c\,\lVert x \rVert_V$이다. 이 어림은 부분공간 위의 $p$에 눌린 연장에도 통한다.

$(D, \preceq)$에 (2)를 $S = D$로 써서 $W = M + \operatorname{span}_{\mathbb{R}} D$ 위의 $p$에 눌린 연장 $g$를 얻는다. 위의 어림에 의해 $g$는 유계이고 $\lVert g \rVert_{\mathrm{op}} \le c$이다. $W$는 $D$를 포함하므로 조밀하다. [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 $g$의 연속인 연장 $F \in \mathscr{L}(V, \mathbb{R})$가 정확히 하나 있다($\mathbb{R}$는 바나흐 공간이다). $M \subseteq W$이므로 $F|_M = f$이다. 부분선형 범함수와 반노름의 (4)에 의해 $p$가 연속이므로 $F - p$는 연속이고, $\{x \in V : F(x) - p(x) \le 0\}$은 $W$를 포함하는 닫힌집합이므로 $V$이다. 따라서 $F$는 $p$에 눌린다. $g$와 $F$는 $(D, \preceq)$, $p$, $M$, $f$로 정해졌다.

**(5).** $F$가 $V$ 위의 $p$에 눌린 연장이라 하자. $v \in M$이면 $F(v) = f(v) = \alpha(v) = \beta(v)$이고, $v \notin M$이면 $F$를 $M + \mathbb{R}v$로 제한한 것에 (1)을 쓰면 $\alpha(v) \le F(v) \le \beta(v)$이다.

거꾸로 $\alpha(v) \le s \le \beta(v)$라 하자. $v \in M$이면 $s = f(v)$이고, (3)이나 (4)가 주는 연장의 값이 $s$이다. $v \notin M$이면 (1)에 의해 $M + \mathbb{R}v$ 위의 $p$에 눌린 연장 $g$로서 $g(v) = s$인 것이 있다. $M$과 $f$의 자리에 $M + \mathbb{R}v$와 $g$를 두어도 (3)이나 (4)의 가정은 그대로 성립하므로, $g$를 연장하는 $V$ 위의 $p$에 눌린 연장이 있다.

$M = \{0_V\}$이면 $\alpha(v) = -p(-v)$이고 $\beta(v) = p(v)$이다.

**(6).** 가분이면 정렬 가분 공간의 (1)의 (i)에 의해 정렬 가분이다.
:::

## 예시와 반례

:::example[평면에서 나올 수 있는 값]
$V = \mathbb{R}^2$, $p(x_1, x_2) = \max\{x_1, x_2\}$, $M = \{0_V\}$이라 합시다. $v = (1, -1)$이면 $p(v) = 1$, $-p(-v) = -1$이므로 (5)에 의해 $p$에 눌리는 선형범함수의 $v$에서의 값은 $[-1, 1]$의 모든 수입니다. 직접 보아도 눌리는 것은 $a \ge 0$, $b \ge 0$, $a + b = 1$인 $F(x_1, x_2) = a x_1 + b x_2$이고 $F(v) = a - b$입니다. $v = (1, 1)$이면 $p(v) = -p(-v) = 1$이므로 값은 $1$뿐입니다.
:::

:::example[연장이 하나로 정해지는 벡터]
$M$이 $(1, 1)$이 생성하는 직선이고 $f(t, t) = t$라 합시다. $p(x_1, x_2) = \max\{x_1, x_2\}$에 대하여 $v = (1, 0)$을 보태면
$$
\begin{aligned}
\alpha(v) &= \sup_{t} \bigl(t - \max\{t - 1, t\}\bigr) = 0, \\
\beta(v) &= \inf_{t} \bigl(\max\{t + 1, t\} - t\bigr) = 1
\end{aligned}
$$
입니다. $F(1, 0)$의 값을 $[0, 1]$에서 정하면 $F(0, 1) = 1 - F(1, 0)$이 따라 나옵니다.
:::

:::counterexample[눌리지 않는 범함수에서 시작할 때]
$V = \mathbb{R}^2$이고 $p(x_1, x_2) = |x_2|$라 합시다. $M = \mathbb{R} \times \{0\}$ 위에서 $f(x_1, 0) = x_1$은 $f(1, 0) = 1 > 0 = p(1, 0)$이므로 $p$에 눌리지 않습니다. $f$를 연장하는 범함수는 모두 $(1, 0)$에서 값이 $1$이므로 $p$에 눌리는 것이 없습니다. $M$에서의 부등식이라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[(2)에서 구간의 오른쪽 끝 대신 늘 왼쪽 끝이나 가운데 점을 쓰기로 하면 증명이 어디서 달라지는가?]
$G(h)$의 값만 달라지고 나머지는 그대로입니다. 증명에 쓰인 것은 정한 수가 $\alpha(a)$와 $\beta(a)$ 사이에 있다는 것과, 그 수가 $h$로 정해진다는 것뿐입니다. 얻는 범함수는 다를 수 있습니다.
:::

:::check[$p$가 노름의 상수배 $p(x) = c\,\lVert x \rVert_V$일 때 (4)는 어떤 정리가 되는가?]
$M$에서 $|f(m)| \le c\,\lVert m \rVert_V$인 범함수를 같은 상수 $c$로 $V$ 전체까지 연장한다는 정리입니다. $c = \lVert f \rVert_{\mathrm{op}}$로 두면 노름을 지키는 연장입니다.
:::
