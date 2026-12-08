---
title: 밑점 바꾸기
title_en: Change of Base Point
aliases: [밑점 바꾸기 사상, 밑점에 따른 기본군, 기본군은 밑점에 따르지 않는다, change of base point, change-of-basepoint isomorphism, independence of base point]
kind: theorem
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: x₀ 에서 x₁ 로 가는 연속 경로 α 가 있으면 [γ] 를 [α⁻][γ][α] 로 보내는 함수 β_α 가 π₁(X, x₀) 에서 π₁(X, x₁) 로의 동형사상이라는 정리. β_α 는 [α] 에만 따르고, 이은 연속 경로에는 합성이 대응하며, 같은 경로 성분의 두 점에서 기본군은 동형이다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, group, group-homomorphism, group-isomorphism, interval, topological-space, continuous-map, composition-of-continuous-maps, continuous-path, path-connected-space, path-component, path-homotopy, homotopy-is-an-equivalence-relation, groupoid-laws-for-paths, fundamental-group, homeomorphism-examples, subspace-and-continuity, circle-from-interval, topology-examples]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 The fundamental group 소절, Theorem fundamental-group-independent-of-basepoint 과 그 증명 (content/homotopy.tex:197–222), Corollary (223–225); exercises.tex 의 Set #4, 연습문제 4.4, 4.5, 4.6 (146–148)"
    checked: original
    note: "출처 Theorem(homotopy.tex:197–204)은 x 에서 y 로 가는 경로 α 에 대하여 α̂([γ]) = [α^{-1}] ⋆ [γ] ⋆ [α] 가 잘 정의된 동형사상 π₁(X, x) → π₁(X, y) 라고 진술하고, 이 항목의 (1)–(3)과 같다. 출처는 이 사상을 α̂ 로 쓰고, 이 항목은 β_α 로 쓴다. 출처 증명(205–222)은 잘 정의됨을 경로 호모토피 G(s, t) 를 세워 보이고, 이 항목은 경로류의 곱이 집합에만 따른다는 것으로 보인다. 역사상이 (α^{-1})^ 라는 것(217–221)은 이 항목의 (3)과 같다. (4)는 출처 연습문제 4.6, (5)는 연습문제 4.5(exercises.tex:147–148)이다. 출처 Corollary(223–225)는 경로연결 공간에서 π₁(X, x) 가 동형을 빼고 x 에 따르지 않는다고 하고, 이 항목의 (7)이 그것을 같은 경로 성분의 두 점으로 진술한다. 확인 질문 '서로 다른 경로 성분에 있는 두 점의 기본군은 동형일 수 있는가?' 에서 이산공간의 닫힌 연속 경로가 상수라는 논법은 출처 연습문제 4.4(exercises.tex:146, π₁(ℚ, x) 를 구하라)와 같은 발상이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "1.10 Change of base point and unbased homotopies 의 첫 문단과 Lemma 1.11 (cc.tex:458–477, p. 4), 식 (1.5) (cc.tex:372–379, p. 3)"
    checked: original
    note: "출처 Lemma 1.11 은 x₀ 에서 x₁ 로 가는 경로 u 에 대하여 [v] 를 [u]·[v]·[ū] 로 보내는 사상 π₁(X, x₁) → π₁(X, x₀) 이 동형사상이라고 하고, 증명은 경로의 곱의 규칙과 식 (1.5)에서 곧바로 따른다고만 한다. 출처의 사상은 방향이 이 항목과 반대이고, 이 항목의 기호로 β_{u⁻} 이다. 출처의 첫 문단(cc.tex:461–464)은 새 밑점이 다른 경로 성분에 있으면 두 기본군 사이에 아무 관계가 없다고 적는다. 이 항목의 확인 질문 '서로 다른 경로 성분에 있는 두 점의 기본군은 동형일 수 있는가?' 는 그런 두 점에서도 기본군이 동형일 수 있는 예이다. 출처는 Lemma 1.11 의 사상을 [u] 로 켤레 잡기(conjugation with [u])라 부르고, (8)이 닫힌 연속 경로를 따라 바꾸면 켤레를 취하는 것이 된다고 하는 것과 같은 꼴이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
연속 경로, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이고, 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy]]의 것이며, 경로류의 곱 $[\gamma][\delta]$는 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 것이다. 닫힌 연속 경로와 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의 것이고, 준동형과 동형사상, $\cong$은 [[group-homomorphism|군 준동형]]과 [[group-isomorphism|군 동형사상]]의 것이며, 경로 성분은 [[path-component]]의 것이다. 아래에서 $X$는 위상공간이다.

**세 경로류의 곱.** $[\gamma]$, $[\delta]$, $[\varepsilon]$이 차례로 이을 수 있는 연속 경로의 경로류, 곧 $\gamma(1) = \delta(0)$이고 $\delta(1) = \varepsilon(0)$이면 [[groupoid-laws-for-paths|군양 법칙]]의 (3)에 의해 $([\gamma][\delta])[\varepsilon] = [\gamma]([\delta][\varepsilon])$이다. 이것을 괄호 없이 $[\gamma][\delta][\varepsilon]$로 쓴다.

**밑점 바꾸기 사상.** $\alpha$가 $x_0$에서 $x_1$로 가는 $X$의 연속 경로라 하자. $a \in \pi_1(X, x_0)$에 $[\alpha^-]\,a\,[\alpha]$를 대응시키는 함수를 $\beta_\alpha$로 쓴다. 곧 $x_0$에서의 닫힌 연속 경로 $\gamma$에 대하여
$$
\beta_\alpha([\gamma]) = [\alpha^-][\gamma][\alpha]
$$
이다. $\beta_\alpha$를 $\alpha$를 따라 **밑점을 바꾸는 사상**이라 한다.

다음이 성립한다.

1. (잘 정의된다) $a \in \pi_1(X, x_0)$이면 $[\alpha^-]\,a\,[\alpha]$는 정의되고, $\gamma \in a$이면 $[\alpha^-]\,a\,[\alpha] = [(\alpha^- \ast \gamma) \ast \alpha]$이며, 이것은 $\pi_1(X, x_1)$의 원소이다. 따라서 $\beta_\alpha$는 함수 $\beta_\alpha : \pi_1(X, x_0) \to \pi_1(X, x_1)$이다.
2. (준동형) $\beta_\alpha$는 군 $\pi_1(X, x_0)$에서 군 $\pi_1(X, x_1)$로의 준동형이다.
3. (동형사상) $\beta_\alpha$는 동형사상이고, 그 역함수는 $\beta_{\alpha^-} : \pi_1(X, x_1) \to \pi_1(X, x_0)$이다. 곧 $\beta_{\alpha^-} \circ \beta_\alpha$와 $\beta_\alpha \circ \beta_{\alpha^-}$는 각각 $\pi_1(X, x_0)$과 $\pi_1(X, x_1)$ 위의 항등함수이다.
4. (경로류에만 따른다) $\alpha'$이 $\alpha$와 경로 호모토픽이면 $\beta_{\alpha'} = \beta_\alpha$이다.
5. (이은 연속 경로) $\alpha'$이 $x_1$에서 $x_2$로 가는 $X$의 연속 경로이면 $(\alpha \ast \alpha')^- = \alpha'^- \ast \alpha^-$이고 $\beta_{\alpha \ast \alpha'} = \beta_{\alpha'} \circ \beta_\alpha$이다.
6. (상수 연속 경로) $\alpha$가 $x_0$의 상수 연속 경로이면 $\beta_\alpha$는 $\pi_1(X, x_0)$ 위의 항등함수이다.
7. (같은 경로 성분의 두 점) $x_1$이 $x_0$을 포함하는 경로 성분에 속하면 $\pi_1(X, x_0) \cong \pi_1(X, x_1)$이다. 특히 $X$가 경로연결 공간이면 $X$의 모든 점 $x$, $y$에서 $\pi_1(X, x) \cong \pi_1(X, y)$이다. 이때 $\pi_1(X, x_0)$의 원소가 하나뿐인 것은 정확히 $\pi_1(X, x_1)$의 원소가 하나뿐일 때이다.
8. (닫힌 연속 경로를 따라 바꾸기) $\alpha$가 $x_0$에서의 닫힌 연속 경로이면 모든 $a \in \pi_1(X, x_0)$에서 $\beta_\alpha(a) = [\alpha]^{-1}\,a\,[\alpha]$이다. 여기서 역원과 곱은 군 $\pi_1(X, x_0)$의 것이다. 특히 $\pi_1(X, x_0)$이 아벨군이면 $\beta_\alpha$는 항등함수이고, 그러면 $x_0$에서 $x_1$로 가는 $X$의 두 연속 경로 $\alpha$, $\alpha'$에 대하여 언제나 $\beta_\alpha = \beta_{\alpha'}$이다.
:::

:::english
Paths, constant paths, the reverse path $\gamma^-$ and the concatenation $\gamma \ast \delta$ are as in the entry on paths in a topological space, "path homotopic" and path classes $[\gamma]$ as in the entry on path homotopies, and the product $[\gamma][\delta]$ as in the entry on products of path classes. Loops and the fundamental group $\pi_1(X, x_0)$ are as in the entry on the fundamental group; homomorphisms, isomorphisms and $\cong$ as in the entries on group homomorphisms and isomorphisms; path components as in the entry on path components. Let $X$ be a topological space.

**Product of three path classes.** If $[\gamma]$, $[\delta]$, $[\varepsilon]$ are path classes of paths that can be concatenated in turn, i.e. $\gamma(1) = \delta(0)$ and $\delta(1) = \varepsilon(0)$, then $([\gamma][\delta])[\varepsilon] = [\gamma]([\delta][\varepsilon])$ by (3) of the groupoid laws, and we write this without parentheses as $[\gamma][\delta][\varepsilon]$.

**Change-of-base-point map.** Let $\alpha$ be a path in $X$ from $x_0$ to $x_1$. Write $\beta_\alpha$ for the function assigning $[\alpha^-]\,a\,[\alpha]$ to $a \in \pi_1(X, x_0)$; that is, for a loop $\gamma$ based at $x_0$,
$$
\beta_\alpha([\gamma]) = [\alpha^-][\gamma][\alpha].
$$
It is called the map **changing the base point along $\alpha$**.

The following hold.

1. (Well defined) If $a \in \pi_1(X, x_0)$, then $[\alpha^-]\,a\,[\alpha]$ is defined, equals $[(\alpha^- \ast \gamma) \ast \alpha]$ for every $\gamma \in a$, and lies in $\pi_1(X, x_1)$. Hence $\beta_\alpha$ is a function $\pi_1(X, x_0) \to \pi_1(X, x_1)$.
2. (Homomorphism) $\beta_\alpha$ is a homomorphism from $\pi_1(X, x_0)$ to $\pi_1(X, x_1)$.
3. (Isomorphism) $\beta_\alpha$ is an isomorphism with inverse function $\beta_{\alpha^-} : \pi_1(X, x_1) \to \pi_1(X, x_0)$; that is, $\beta_{\alpha^-} \circ \beta_\alpha$ and $\beta_\alpha \circ \beta_{\alpha^-}$ are the identity functions of $\pi_1(X, x_0)$ and $\pi_1(X, x_1)$.
4. (Depends only on the path class) If $\alpha'$ is path homotopic to $\alpha$, then $\beta_{\alpha'} = \beta_\alpha$.
5. (Concatenation) If $\alpha'$ is a path in $X$ from $x_1$ to $x_2$, then $(\alpha \ast \alpha')^- = \alpha'^- \ast \alpha^-$ and $\beta_{\alpha \ast \alpha'} = \beta_{\alpha'} \circ \beta_\alpha$.
6. (Constant path) If $\alpha$ is the constant path at $x_0$, then $\beta_\alpha$ is the identity function of $\pi_1(X, x_0)$.
7. (Two points in one path component) If $x_1$ lies in the path component containing $x_0$, then $\pi_1(X, x_0) \cong \pi_1(X, x_1)$. In particular, if $X$ is path-connected, then $\pi_1(X, x) \cong \pi_1(X, y)$ for all points $x$, $y$ of $X$. In that situation $\pi_1(X, x_0)$ has exactly one element exactly when $\pi_1(X, x_1)$ does.
8. (Changing along a loop) If $\alpha$ is a loop based at $x_0$, then $\beta_\alpha(a) = [\alpha]^{-1}\,a\,[\alpha]$ for all $a \in \pi_1(X, x_0)$, with inverse and products taken in the group $\pi_1(X, x_0)$. In particular, if $\pi_1(X, x_0)$ is abelian, then $\beta_\alpha$ is the identity, and then $\beta_\alpha = \beta_{\alpha'}$ for any two paths $\alpha$, $\alpha'$ in $X$ from $x_0$ to $x_1$.
:::

## 직관

$x_1$에서의 닫힌 연속 경로를 $x_0$에서의 닫힌 연속 경로에서 얻는 가장 쉬운 방법은 "$x_1$에서 출발해 $\alpha$를 거꾸로 따라 $x_0$으로 가고, 거기서 닫힌 연속 경로를 한 바퀴 돈 뒤, $\alpha$를 따라 $x_1$로 돌아오는" 것입니다. 이것이 $\alpha^-$, $\gamma$, $\alpha$를 차례로 이은 것이고, $\beta_\alpha$는 그 경로류를 줍니다. 거꾸로 $\alpha^-$를 따라 같은 일을 하면 $x_1$에서 $x_0$으로 돌아옵니다. 두 번 하면 $\alpha$와 $\alpha^-$가 맞붙어 지워지므로($[\alpha][\alpha^-]$가 상수 연속 경로의 경로류이므로) 원래의 경로류로 돌아오고, 그래서 $\beta_\alpha$는 동형사상입니다.

이 동형사상은 두 점과 함께 $\alpha$를 고른 데 따라 정해집니다. $x_0$에서의 닫힌 연속 경로 $\alpha$를 따라 바꾸면 (8)에 의해 $[\alpha]$의 켤레를 취하는 것이고, 기본군이 아벨군이 아니면 이것은 항등함수가 아닐 수 있습니다. 그래서 두 기본군이 동형이라는 것은 말할 수 있어도, 같은 경로 성분의 두 점의 기본군 사이에 "단 하나의 자연스러운" 동형사상이 있다고는 말할 수 없습니다. 기본군이 아벨군일 때는 (8)에 의해 어느 $\alpha$를 골라도 같은 동형사상이 됩니다.

동형사상을 얻으려면 $x_0$에서 $x_1$로 가는 연속 경로가 있어야 합니다. 서로 다른 경로 성분에 있는 두 점에서 기본군을 이어 주는 것은 이 항목에 없습니다. 그런 두 점의 기본군은 동형일 수도 있고 아닐 수도 있습니다.

## 증명

:::idea
모든 것은 경로류의 곱의 결합 법칙, 항등원, 역원([[groupoid-laws-for-paths|군양 법칙]]의 (3)–(5))으로 계산한다. 준동형임은 가운데에서 맞붙는 $[\alpha][\alpha^-]$가 $x_0$의 상수 연속 경로의 경로류여서 지워진다는 것이고, 역함수는 $\alpha^-$를 따라 되돌아가는 사상이다.
:::

:::hint
$\beta_\alpha(a)\,\beta_\alpha(b)$를 여섯 개의 경로류의 곱으로 적고 가운데의 $[\alpha][\alpha^-]$를 먼저 계산한다. $(\alpha \ast \alpha')^-$와 $\alpha'^- \ast \alpha^-$는 $t \le \tfrac{1}{2}$와 $t \ge \tfrac{1}{2}$에서 값을 따로 셈해 비교한다.
:::

:::proof
아래에서 "경로 (3)"처럼 쓴 것은 [[continuous-path]]의 번호이고, "동치 (5)의 (ii)"는 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의, "군양 (2)의 (i)"은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의, "기본군 (1)"은 [[fundamental-group]]의 번호이다. $c_0$, $c_1$은 각각 $x_0$, $x_1$의 상수 연속 경로이다. 경로 (2)에 의해 $\alpha^-$는 $x_1$에서 $x_0$으로 가는 연속 경로이고 $(\alpha^-)^- = \alpha$이다.

경로류의 곱을 여러 개 계산할 때 쓰는 것은 다음이다. 차례로 이을 수 있는 연속 경로의 경로류에 대하여, 군양 (3)의 류의 등식에 의해 곱의 괄호를 어떻게 쳐도 값이 같다(세 개에 대해 쓰고, 네 개 이상은 이웃한 셋의 괄호를 하나씩 옮겨 바꾼다). 군양 (4)에 의해 $x$에서 $y$로 가는 연속 경로 $\gamma$에 대하여 $[c_x][\gamma] = [\gamma] = [\gamma][c_y]$이고($c_x$, $c_y$는 $x$, $y$의 상수 연속 경로), 군양 (5)의 (ii)에 의해 $[\gamma][\gamma^-] = [c_x]$, $[\gamma^-][\gamma] = [c_y]$이다. 특히 $[\alpha][\alpha^-] = [c_0]$이고 $[\alpha^-][\alpha] = [c_1]$이다.

**(1).** $a \in \pi_1(X, x_0)$이고 $\gamma \in a$라 하자. 기본군 (1)에 의해 $\gamma$는 $x_0$에서의 닫힌 연속 경로이고 $a = [\gamma]$이다. $\alpha^-(1) = x_0 = \gamma(0)$이고 $\gamma(1) = x_0 = \alpha(0)$이므로 세 경로류는 차례로 이을 수 있고, 군양 (2)의 (i)을 두 번 쓰면 $[\alpha^-][\gamma][\alpha] = ([\alpha^-][\gamma])[\alpha] = [\alpha^- \ast \gamma][\alpha] = [(\alpha^- \ast \gamma) \ast \alpha]$이다. 경로 (3)에 의해 $(\alpha^- \ast \gamma) \ast \alpha$는 $\alpha^-(0) = x_1$에서 $\alpha(1) = x_1$로 가는 연속 경로이므로 이 경로류는 $\pi_1(X, x_1)$의 원소이다. 군양 (2)의 (ii)에 의해 경로류의 곱은 두 집합에만 따르므로 $[\alpha^-]\,a\,[\alpha]$는 $a$에만 따라 정해지고, $\beta_\alpha$는 $\pi_1(X, x_0)$에서 $\pi_1(X, x_1)$로의 함수이다.

**(2).** $a, b \in \pi_1(X, x_0)$이라 하자. 위의 규칙으로
$$
\begin{aligned}
&\beta_\alpha(a)\,\beta_\alpha(b) \\
&= [\alpha^-]\,a\,[\alpha][\alpha^-]\,b\,[\alpha] \\
&= [\alpha^-]\,a\,[c_0]\,b\,[\alpha] \\
&= [\alpha^-]\,(ab)\,[\alpha] = \beta_\alpha(ab)
\end{aligned}
$$
이다. 셋째 줄에서 $a$는 $x_0$에서의 닫힌 연속 경로의 경로류이므로 $a[c_0] = a$이다. 여기서 $ab$는 군 $\pi_1(X, x_0)$의 곱이고, 기본군의 정의에 의해 그것은 경로류의 곱 $ab$와 같다. 따라서 $\beta_\alpha$는 준동형이다.

**(3).** $\alpha^-$는 $x_1$에서 $x_0$으로 가는 연속 경로이므로 (1), (2)를 $\alpha^-$에 쓰면 $\beta_{\alpha^-} : \pi_1(X, x_1) \to \pi_1(X, x_0)$은 준동형이고, $(\alpha^-)^- = \alpha$이므로 $\beta_{\alpha^-}(b) = [\alpha]\,b\,[\alpha^-]$이다. $a \in \pi_1(X, x_0)$이면
$$
\begin{aligned}
&\beta_{\alpha^-}(\beta_\alpha(a)) \\
&= [\alpha][\alpha^-]\,a\,[\alpha][\alpha^-] \\
&= [c_0]\,a\,[c_0] = a
\end{aligned}
$$
이고, 같은 방식으로 $b \in \pi_1(X, x_1)$이면 $\beta_\alpha(\beta_{\alpha^-}(b)) = [c_1]\,b\,[c_1] = b$이다. 따라서 $\beta_\alpha(a) = \beta_\alpha(a')$이면 $a = \beta_{\alpha^-}(\beta_\alpha(a)) = \beta_{\alpha^-}(\beta_\alpha(a')) = a'$이므로 $\beta_\alpha$는 단사이고, $b \in \pi_1(X, x_1)$이면 $b = \beta_\alpha(\beta_{\alpha^-}(b))$이므로 전사이다. [[injective-surjective-bijective|전단사]]인 준동형이므로 $\beta_\alpha$는 동형사상이다. 역관계 $\beta_\alpha^{-1}$은 [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 $\pi_1(X, x_1)$에서 $\pi_1(X, x_0)$으로의 함수이고, $b \in \pi_1(X, x_1)$이면 $\beta_\alpha(\beta_{\alpha^-}(b)) = b$이므로 $(b, \beta_{\alpha^-}(b)) \in \beta_\alpha^{-1}$, 곧 $\beta_\alpha^{-1}(b) = \beta_{\alpha^-}(b)$이다. 따라서 역함수는 $\beta_{\alpha^-}$이다.

**(4).** $\alpha'$이 $\alpha$와 경로 호모토픽이면 $\alpha'$도 $x_0$에서 $x_1$로 가고, 동치 (5)의 (ii)에 의해 $[\alpha'] = [\alpha]$이며 군양 (5)의 (iii)에 의해 $[\alpha'^-] = [\alpha^-]$이다. 따라서 모든 $a$에서 $\beta_{\alpha'}(a) = [\alpha'^-]\,a\,[\alpha'] = [\alpha^-]\,a\,[\alpha] = \beta_\alpha(a)$이다.

**(5).** 경로 (3)에 의해 $\alpha \ast \alpha'$은 $x_0$에서 $x_2$로 가는 연속 경로이고, 경로 (2)와 (3)에 의해 $\alpha'^- \ast \alpha^-$는 $x_2$에서 $x_0$으로 가는 연속 경로이다. $t \in [0, 1]$이라 하자. $t \le \tfrac{1}{2}$이면 $1 - t \ge \tfrac{1}{2}$이므로 $(\alpha \ast \alpha')^-(t) = (\alpha \ast \alpha')(1 - t) = \alpha'(1 - 2t)$이고, $(\alpha'^- \ast \alpha^-)(t) = \alpha'^-(2t) = \alpha'(1 - 2t)$이다. $t \ge \tfrac{1}{2}$이면 $1 - t \le \tfrac{1}{2}$이므로 $(\alpha \ast \alpha')^-(t) = \alpha(2 - 2t)$이고, $(\alpha'^- \ast \alpha^-)(t) = \alpha^-(2t - 1) = \alpha(1 - (2t - 1)) = \alpha(2 - 2t)$이다. 두 함수는 정의역이 같고 모든 점에서 값이 같으므로 $(\alpha \ast \alpha')^- = \alpha'^- \ast \alpha^-$이다. 따라서 $a \in \pi_1(X, x_0)$이면 군양 (2)의 (i)에 의해 $[(\alpha \ast \alpha')^-] = [\alpha'^-][\alpha^-]$, $[\alpha \ast \alpha'] = [\alpha][\alpha']$이고
$$
\begin{aligned}
&\beta_{\alpha \ast \alpha'}(a) \\
&= [\alpha'^-][\alpha^-]\,a\,[\alpha][\alpha'] \\
&= [\alpha'^-]\,\beta_\alpha(a)\,[\alpha'] \\
&= \beta_{\alpha'}(\beta_\alpha(a))
\end{aligned}
$$
이다.

**(6).** $\alpha = c_0$이면 모든 $t$에서 $\alpha^-(t) = x_0$이므로 $\alpha^- = c_0$이고, $a \in \pi_1(X, x_0)$이면 $\beta_\alpha(a) = [c_0]\,a\,[c_0] = a$이다.

**(7).** [[path-component]]의 (2)에 의해 $x_1$이 $x_0$을 포함하는 경로 성분에 속하면 $x_0$에서 $x_1$로 가는 $X$의 연속 경로 $\alpha$가 있고, (3)에 의해 $\beta_\alpha$는 동형사상이므로 $\pi_1(X, x_0) \cong \pi_1(X, x_1)$이다. $X$가 경로연결 공간이면 [[path-connected-space]]의 정의에 의해 모든 $x$, $y \in X$에서 $x$에서 $y$로 가는 연속 경로가 있으므로 같은 결론이 나온다. $\beta_\alpha$는 전단사이므로, $\pi_1(X, x_0) = \{a\}$이면 $\pi_1(X, x_1) = \{\beta_\alpha(a)\}$이고, $\pi_1(X, x_1) = \{b\}$이면 $\pi_1(X, x_0) = \{\beta_{\alpha^-}(b)\}$이다.

**(8).** $\alpha$가 $x_0$에서의 닫힌 연속 경로이면 [[fundamental-group]]의 (3)에 의해 $[\alpha] \in \pi_1(X, x_0)$이고 그 역원은 $[\alpha^-]$이므로 $\beta_\alpha(a) = [\alpha]^{-1}\,a\,[\alpha]$이다. $\pi_1(X, x_0)$이 아벨군이면 $[\alpha]^{-1}\,a\,[\alpha] = [\alpha]^{-1}[\alpha]\,a = a$이다. 이제 $\alpha$, $\alpha'$이 $x_0$에서 $x_1$로 가는 연속 경로이고 $\pi_1(X, x_0)$이 아벨군이라 하자. $\alpha'^-$는 $x_1$에서 $x_0$으로 가므로 $\alpha \ast \alpha'^-$는 $x_0$에서의 닫힌 연속 경로이고, (5)를 $\alpha$와 $\alpha'^-$에 쓰면 $\beta_{\alpha \ast \alpha'^-} = \beta_{\alpha'^-} \circ \beta_\alpha$이고, 방금 본 것에 의해 이것은 $\pi_1(X, x_0)$ 위의 항등함수이다. (3)을 $\alpha'$에 쓰면 $\beta_{\alpha'} \circ \beta_{\alpha'^-}$는 $\pi_1(X, x_1)$ 위의 항등함수이므로, 모든 $a \in \pi_1(X, x_0)$에서
$$
\begin{aligned}
\beta_\alpha(a) &= \beta_{\alpha'}\bigl(\beta_{\alpha'^-}(\beta_\alpha(a))\bigr) \\
&= \beta_{\alpha'}(a)
\end{aligned}
$$
이다. 첫 등식은 방금 쓴 (3)이고, 둘째 등식은 $\beta_{\alpha'^-}(\beta_\alpha(a)) = a$이다.
:::

## 예시와 반례

:::example[원 위에서 반 바퀴 돌아 밑점 바꾸기]
$\mathbb{T}$와 $e$, $e_0$은 [[circle-from-interval]]의 것이다. $t$를 $t/2$로 보내는 함수 $[0, 1] \to \mathbb{R}$은 [[homeomorphism-examples]]의 (1)과 [[subspace-and-continuity]]에 의해 연속이므로, $e$와의 합성 $\alpha(t) = e(t/2)$는 [[composition-of-continuous-maps|연속함수의 합성]]에 의해 $1$에서 $e(\tfrac{1}{2})$로 가는 $\mathbb{T}$의 연속 경로이다. $\beta_\alpha([e_0]) = [(\alpha^- \ast e_0) \ast \alpha]$를 구해 보자.

$[0, 1]$에서 $\mathbb{R}$로 가는 연속 경로 $\lambda_1(u) = (1 - u)/2$, $\lambda_2(u) = u$, $\lambda_3(u) = u/2 + 1$을 두면(모두 $u$의 일차식이어서 $\alpha$와 같은 방식으로 연속이다) $\lambda_1$은 $\tfrac{1}{2}$에서 $0$으로, $\lambda_2$는 $0$에서 $1$로, $\lambda_3$은 $1$에서 $\tfrac{3}{2}$로 가므로 $L = (\lambda_1 \ast \lambda_2) \ast \lambda_3$은 $\tfrac{1}{2}$에서 $\tfrac{3}{2}$로 가는 $\mathbb{R}$의 연속 경로이다. [[circle-from-interval]]의 (1)의 (ii)에 의해 $e(u/2 + 1) = e(u/2)$이므로 $e \circ \lambda_1 = \alpha^-$, $e \circ \lambda_2 = e_0$, $e \circ \lambda_3 = \alpha$이고, [[continuous-path]]의 (4)에 의해 $e \circ L = (\alpha^- \ast e_0) \ast \alpha$이다.

$\mu(s) = s + \tfrac{1}{2}$도 $\tfrac{1}{2}$에서 $\tfrac{3}{2}$로 가는 $\mathbb{R}$의 연속 경로이므로 [[path-homotopy]]의 (2)의 (i)에 의해 $L$은 $\mathbb{R}$에서 $\mu$와 경로 호모토픽이고, (3)에 의해 $e \circ L$은 $e \circ \mu$와 경로 호모토픽이다. 따라서
$$
\beta_\alpha([e_0]) = [e \circ \mu]
$$
이고, $e \circ \mu$는 $s$를 $e(s + \tfrac{1}{2})$로 보내는 $e(\tfrac{1}{2})$에서의 닫힌 연속 경로이다. 곧 $1$에서 한 바퀴 도는 닫힌 연속 경로는 $e(\tfrac{1}{2})$에서 같은 방향으로 한 바퀴 도는 닫힌 연속 경로로 옮겨진다. 예컨대 $s = \tfrac{1}{4}$에서 $L$의 값은 $(\lambda_1 \ast \lambda_2)(\tfrac{1}{2}) = \lambda_1(1) = 0$이고 $\mu(\tfrac{1}{4}) = \tfrac{3}{4}$이다. 두 함수는 다르지만 경로 호모토픽이다.
:::

:::counterexample[밑점이 다를 때 차례를 바꾸면 곱이 정의되지 않는다]
$X = \mathbb{R}$, $x_0 = 0$, $x_1 = 1$이고 $\alpha(t) = t$라 하자. $c$를 $0$의 상수 연속 경로라 하면 $\beta_\alpha([c]) = [\alpha^-][c][\alpha]$는 $1$의 상수 연속 경로의 경로류이다(군양 법칙의 (4)와 (5)). 그러나 차례를 바꾼 $[\alpha][c][\alpha^-]$는 정의되지 않는다. $\alpha(1) = 1 \ne 0 = c(0)$이어서 $[\alpha][c]$가 정의되지 않기 때문이다. $x_0$에서 $x_1$로 가는 $\alpha$로 $\pi_1(X, x_0)$의 원소를 옮길 때는 $[\alpha^-]$를 앞에, $[\alpha]$를 뒤에 둔다. 앞뒤를 바꾸어 $b$를 $[\alpha]\,b\,[\alpha^-]$로 보내는 함수는 $\pi_1(X, x_1)$에서 $\pi_1(X, x_0)$으로 가는 $\beta_{\alpha^-}$이다.
:::

## 확인 질문

:::check[서로 다른 경로 성분에 있는 두 점의 기본군은 동형일 수 있는가?]
그렇다. $X = \{0, 1\}$에 이산위상을 주자([[topology-examples]]). [[path-component]]의 (11)의 (i)에 의해 경로 성분은 $\{0\}$과 $\{1\}$이므로 $0$과 $1$은 서로 다른 경로 성분에 있다. $0$에서의 닫힌 연속 경로 $\gamma$의 상은 [[path-connected-space]]의 (5)에 의해 경로연결 부분집합이고, 같은 항목의 (4)의 (iii)에 의해 서로 다른 두 점을 갖지 않으므로 $\{0\}$이다. 곧 $\gamma$는 상수 연속 경로이고 $\pi_1(X, 0)$의 원소는 하나뿐이다. 같은 방식으로 $\pi_1(X, 1)$의 원소도 하나뿐이고, 원소가 하나뿐인 두 군 사이의 유일한 함수는 동형사상이다. 따라서 (7)의 역은 성립하지 않는다.
:::

:::check[$\gamma$가 $x_0$에서의 닫힌 연속 경로일 때 $\beta_\gamma([\gamma])$는 무엇인가?]
$[\gamma]$이다. (8)에 의해 $\beta_\gamma([\gamma]) = [\gamma]^{-1}[\gamma][\gamma] = [\gamma]$이다. $\pi_1(X, x_0)$이 아벨군이 아니어도 그렇다.
:::
