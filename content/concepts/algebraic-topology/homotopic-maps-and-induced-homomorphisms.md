---
title: 호모토픽한 사상이 유도하는 준동형
title_en: Homotopic Maps and Induced Homomorphisms
aliases: [호모토피와 유도 준동형, 자유 호모토피의 사각형, 영호모토픽이면 유도 준동형이 자명하다, homotopy invariance of induced homomorphisms, free homotopy square, null-homotopic maps induce trivial homomorphisms]
kind: theorem
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: F 가 f 에서 g 로의 호모토피이고 α 가 F 의 x₀ 에서의 자취이면 g_* = β_α ∘ f_* 라는 정리. 그 바탕은 연속 경로 γ 에 대해 (f∘γ)∗α_{x′} 와 α_x∗(g∘γ) 가 경로 호모토픽이라는 사각형의 등식이다. 따라서 영호모토픽한 사상은 자명한 준동형을 유도하고(항등함수가 영호모토픽이면 기본군의 원소는 하나뿐이다), 호모토픽한 두 사상의 유도 준동형은 함께 단사·전사이다.
requires: [set, function, function-composition, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, real-number-arithmetic, order-properties-of-reals, interval, group, group-homomorphism, group-isomorphism, topological-space, continuous-map, composition-of-continuous-maps, subspace-and-continuity, product-topology, maps-into-a-product, continuous-path, homotopy-of-maps, straight-line-homotopy, path-homotopy, homotopy-is-an-equivalence-relation, groupoid-laws-for-paths, fundamental-group, change-of-base-point, induced-homomorphism, circle-from-interval, modulus-of-complex-number, continuity-of-complex-operations, addition-law-of-complex-exponential]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "1.10 Change of base point and unbased homotopies 의 Lemma 1.12 와 그림 증명 (cc.tex:486–527, p. 4), Corollary 1.13 과 증명 (cc.tex:529–542, p. 4), Corollary 1.14 와 증명 (cc.tex:544–573, pp. 4–5), 그 앞 문단 (cc.tex:479–481, p. 4), f_* 문단 (cc.tex:381–385, p. 3), Example 1.9 (cc.tex:445–451, p. 3), Corollary 1.14 뒤 문단 (cc.tex:575–576, p. 5)"
    checked: original
    note: "(1)은 출처 Lemma 1.12 의 가환 사각형 h(x₀)·f₁(u) ≃ f₀(u)·h(x₁) 을 x 에서 x′ 로 가는 연속 경로 γ 에 대해 쓴 것이다. 출처의 h(x) 는 t 를 h(x, t) 로 보내는 경로의 경로류이고, 이 항목은 그 경로를 α_x 로 쓴다. 출처는 호모토피 (s, t) ↦ h(u(s), t) 의 왼쪽과 위쪽 변을 아래쪽과 오른쪽 변으로 미는 그림으로만 증명하고(cc.tex:503–526), 이 항목은 그 미는 것을 정사각형의 사상 P 로 식을 들어 적는다. (2)는 출처 Corollary 1.13 이고, 출처는 (f₀)_* 를 [h(x₀)] 의 켤레와 (f₁)_* 의 합성으로 적는다. 이 항목의 기호로 그것은 f_* = β_{α⁻} ∘ g_* 이고 (2)와 같은 말이다. (4)는 출처 Corollary 1.14 의 (2)이고, 출처 증명(570–572)은 f_* 뒤에 동형사상을 합성한 것이 c_* 이어서 자명하다는 것으로, 이 항목의 증명과 같은 길이다. 출처 Corollary 1.14 의 (1)은 호모토피 동치가 동형사상을 유도한다는 것이다. (3)은 출처가 1.10 의 Lemma 1.11 뒤 문단(cc.tex:479–481)에서 밑점에 대해 상대적으로 호모토픽인 두 사상은 같은 준동형을 유도한다고 이미 말했다고 적는 것, 그리고 f_* 가 밑점을 지키는 호모토피류에만 따른다는 문장(cc.tex:381–385, p. 3)과 같다. (6)은 출처 Example 1.9(cc.tex:445–451, p. 3)의 물음에 Corollary 1.14 뒤 문단(cc.tex:575–576, p. 5)이 축약 가능한 공간의 기본군은 자명하다고 답하는 것과 같은 결론이다."
  - ref: fuglede-basic-topology
    loc: "exercises.tex 의 Set #4, 연습문제 4.11 의 첫머리와 (b) (153, 156)"
    checked: original
    note: "출처 연습문제 4.11 (b)는 A 의 점을 움직이지 않는 호모토피 F 로 r_* 가 동형사상임을 보이라고 한다. 이 항목의 (3)은 밑점을 움직이지 않는 호모토피에 대해 f_* = g_* 라고 진술하고, 그 연습문제에 쓸 수 있는 꼴이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
연속 경로, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이고, 호모토피, 호모토픽, 영호모토픽은 [[homotopy-of-maps]]의 것이며, 경로 호모토픽과 경로류는 [[path-homotopy]]의 것이다. 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의, 밑점 바꾸기 사상 $\beta_\alpha$는 [[change-of-base-point]]의, 유도 준동형 $f_*$는 [[induced-homomorphism]]의 것이다. 아래에서 $X$, $Y$는 위상공간이고, $f, g : X \to Y$는 연속이며, $F$는 $f$에서 $g$로의 호모토피이다.

**호모토피의 자취.** $x \in X$에 대하여, $t \in [0, 1]$에서의 값이 $F(x, t)$인 함수를 $\alpha_x : [0, 1] \to Y$로 쓰고 $F$의 **$x$에서의 자취**라 한다. [[homotopy-of-maps]]의 (1)의 (ii)에 의해 $\alpha_x$는 $f(x)$에서 $g(x)$로 가는 $Y$의 연속 경로이다.

다음이 성립한다.

1. (사각형) $\gamma$가 $x$에서 $x'$으로 가는 $X$의 연속 경로이면, $f(x)$에서 $g(x')$으로 가는 두 연속 경로
   $$
   (f \circ \gamma) \ast \alpha_{x'}, \qquad \alpha_x \ast (g \circ \gamma)
   $$
   는 경로 호모토픽이다. 따라서 $[f \circ \gamma][\alpha_{x'}] = [\alpha_x][g \circ \gamma]$이다.
2. (유도 준동형의 관계) $x_0 \in X$이고 $\alpha = \alpha_{x_0}$이라 하면, $x_0$에서의 $f_*$와 $g_*$에 대하여
   $$
   g_* = \beta_\alpha \circ f_*
   $$
   이다. 두 변은 $\pi_1(X, x_0)$에서 $\pi_1(Y, g(x_0))$으로 가는 함수이다.
3. (밑점을 움직이지 않는 호모토피) $x_0 \in X$이고 모든 $t \in [0, 1]$에서 $F(x_0, t) = f(x_0)$이면, $f(x_0) = g(x_0)$이고 $x_0$에서의 $f_*$와 $g_*$는 같은 함수 $\pi_1(X, x_0) \to \pi_1(Y, f(x_0))$이다.
4. (영호모토픽한 사상) $f$가 영호모토픽이면 모든 $x_0 \in X$에서 $x_0$에서의 $f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))$은 자명한 준동형이다.
5. (단사와 전사) $x_0 \in X$이면, $x_0$에서의 $f_*$가 단사인 것은 정확히 $g_*$가 단사일 때이고, 전사인 것은 정확히 $g_*$가 전사일 때이며, 동형사상인 것은 정확히 $g_*$가 동형사상일 때이고, 자명한 준동형인 것은 정확히 $g_*$가 자명한 준동형일 때이다.
6. (항등함수가 영호모토픽인 공간) 위상공간 $Z$의 항등함수 $i_Z : Z \to Z$가 영호모토픽이면, 모든 $z_0 \in Z$에서 $\pi_1(Z, z_0)$의 원소는 하나뿐이다.
:::

:::english
Paths, constant paths, the reverse $\gamma^-$ and the concatenation $\gamma \ast \delta$ are as in the entry on paths in a topological space; homotopies, "homotopic" and "null-homotopic" as in the entry on homotopies of maps; "path homotopic" and path classes as in the entry on path homotopies. The fundamental group $\pi_1(X, x_0)$, the change-of-base-point map $\beta_\alpha$ and the induced homomorphism $f_*$ are as in the corresponding entries. Let $X$, $Y$ be topological spaces, $f, g : X \to Y$ continuous, and $F$ a homotopy from $f$ to $g$.

**Traces of a homotopy.** For $x \in X$, write $\alpha_x : [0, 1] \to Y$ for the function whose value at $t \in [0, 1]$ is $F(x, t)$, and call it the **trace of $F$ at $x$**. By (1)(ii) of the entry on homotopies of maps, $\alpha_x$ is a path in $Y$ from $f(x)$ to $g(x)$.

The following hold.

1. (Square) If $\gamma$ is a path in $X$ from $x$ to $x'$, then the two paths
   $$
   (f \circ \gamma) \ast \alpha_{x'}, \qquad \alpha_x \ast (g \circ \gamma)
   $$
   from $f(x)$ to $g(x')$ are path homotopic. Hence $[f \circ \gamma][\alpha_{x'}] = [\alpha_x][g \circ \gamma]$.
2. (Relation between induced homomorphisms) If $x_0 \in X$ and $\alpha = \alpha_{x_0}$, then for $f_*$ and $g_*$ taken at $x_0$,
   $$
   g_* = \beta_\alpha \circ f_*.
   $$
   Both sides are functions from $\pi_1(X, x_0)$ to $\pi_1(Y, g(x_0))$.
3. (Homotopies fixing the base point) If $x_0 \in X$ and $F(x_0, t) = f(x_0)$ for all $t \in [0, 1]$, then $f(x_0) = g(x_0)$, and $f_*$ and $g_*$ taken at $x_0$ are the same function $\pi_1(X, x_0) \to \pi_1(Y, f(x_0))$.
4. (Null-homotopic maps) If $f$ is null-homotopic, then for every $x_0 \in X$ the homomorphism $f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))$ taken at $x_0$ is trivial.
5. (Injectivity and surjectivity) For $x_0 \in X$, $f_*$ taken at $x_0$ is injective exactly when $g_*$ is, surjective exactly when $g_*$ is, an isomorphism exactly when $g_*$ is, and trivial exactly when $g_*$ is.
6. (Spaces whose identity map is null-homotopic) If the identity map $i_Z : Z \to Z$ of a topological space $Z$ is null-homotopic, then $\pi_1(Z, z_0)$ has exactly one element for every $z_0 \in Z$.
:::

## 직관

호모토피 $F$로 $f$를 $g$로 바꿔 가면 $X$의 각 점 $x$의 상은 $f(x)$에서 $g(x)$까지 자취 $\alpha_x$를 그리며 움직입니다. $X$의 연속 경로 $\gamma$의 상도 함께 움직여, $f \circ \gamma$에서 시작해 $g \circ \gamma$에 닿습니다. 이것을 정사각형에 그리면 아래 변이 $f \circ \gamma$, 위 변이 $g \circ \gamma$, 왼쪽 변이 시작점의 자취 $\alpha_x$, 오른쪽 변이 끝점의 자취 $\alpha_{x'}$입니다. 정사각형의 왼쪽 아래 꼭짓점에서 오른쪽 위 꼭짓점으로 가는 길은 "아래 변을 따라간 뒤 오른쪽 변을 올라가는" 것과 "왼쪽 변을 올라간 뒤 위 변을 따라가는" 것 두 가지가 있고, 정사각형 안에서 한쪽을 다른 쪽으로 밀 수 있으므로 두 길은 경로 호모토픽입니다. 이것이 (1)입니다.

$\gamma$가 $x_0$에서의 닫힌 연속 경로이면 왼쪽 변과 오른쪽 변이 같은 자취 $\alpha = \alpha_{x_0}$입니다. 그러면 (1)은 $[f \circ \gamma][\alpha] = [\alpha][g \circ \gamma]$이고, 왼쪽에 $[\alpha^-]$를 곱하면 $[g \circ \gamma] = [\alpha^-][f \circ \gamma][\alpha]$, 곧 $g_*([\gamma])$는 $f_*([\gamma])$를 $\alpha$를 따라 밑점을 바꾼 것입니다. 호모토피가 밑점을 움직이지 않으면 자취가 상수 연속 경로여서 밑점을 바꾸는 일이 사라지고 $f_* = g_*$가 됩니다.

밑점의 자취가 상수 연속 경로가 아니면 (2)는 $f_* = g_*$를 주지 않고, $f(x_0) \ne g(x_0)$이면 $f_*$와 $g_*$는 공역부터 다릅니다. 그래도 둘은 동형사상 $\beta_\alpha$ 하나만큼만 다르므로, 단사인지, 전사인지, 자명한지 같은 성질은 함께 갖습니다. 상수사상이 자명한 준동형을 유도하므로, 상수사상과 호모토픽한 사상도 자명한 준동형을 유도합니다.

## 증명

:::idea
$K(s, t) = F(\gamma(s), t)$는 아래 변이 $f \circ \gamma$, 위 변이 $g \circ \gamma$, 옆 변이 두 자취인 정사각형 위의 연속함수이다. 정사각형의 대각선 반대편 두 꼭짓점을 잇는 두 꺾인 길을 $[0, 1]$에서 정사각형으로 가는 연속 경로로 적고, 그 둘 사이의 직선 호모토피를 $K$로 옮기면 (1)의 경로 호모토피가 된다. 나머지는 (1)을 닫힌 연속 경로에 쓰고 경로류의 곱을 계산하는 것이다.
:::

:::hint
[[groupoid-laws-for-paths|군양 법칙]]의 (4)의 $\varphi_1$, $\varphi_2$로 $s$를 $(\varphi_1(s), \varphi_2(s))$로 보내면 아래 변을 따라간 뒤 오른쪽 변을 올라가는 길이 되고, $(\varphi_2(s), \varphi_1(s))$로 보내면 왼쪽 변을 올라간 뒤 위 변을 따라가는 길이 된다.
:::

:::proof
아래에서 "경로 (3)"처럼 쓴 것은 [[continuous-path]]의 번호이고, "호모토피 (4)"는 [[homotopy-of-maps]]의, "직선 (2)"는 [[straight-line-homotopy]]의, "동치 (5)의 (ii)"는 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의, "군양 (4)"는 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의, "밑점 (1)"은 [[change-of-base-point]]의, "유도 (6)"은 [[induced-homomorphism]]의 번호이다. $[0, 1] \times [0, 1]$에는 곱위상([[product-topology|두 공간의 곱위상]])을 준다.

**(1).** $K : [0, 1] \times [0, 1] \to Y$를 $K(s, t) = F(\gamma(s), t)$로 정한다. 호모토피 (4)를 $Z = [0, 1]$, $k = \gamma$로 쓰면 $K$는 $f \circ \gamma$에서 $g \circ \gamma$로의 호모토피이고, 특히 연속이다.

$\varphi_1$, $\varphi_2 : [0, 1] \to [0, 1]$은 군양 (4)의 것이다. 곧 $s \le \tfrac{1}{2}$이면 $\varphi_1(s) = 2s$, $\varphi_2(s) = 0$이고, $s \ge \tfrac{1}{2}$이면 $\varphi_1(s) = 1$, $\varphi_2(s) = 2s - 1$이며, 둘 다 연속이고 $0$을 $0$으로, $1$을 $1$로 보낸다. $S = [0, 1]$은 $u$, $w \in [0, 1]$이고 $0 \le t \le 1$이면 $(1 - t)u + tw \in [0, 1]$이므로 직선 (2)의 조건을 만족한다. 직선 (2)를 $X = [0, 1]$, $S = [0, 1]$로 두 번 쓰면
$$
\begin{aligned}
P_1(s, u) &= (1 - u)\varphi_1(s) + u\,\varphi_2(s), \\
P_2(s, u) &= (1 - u)\varphi_2(s) + u\,\varphi_1(s)
\end{aligned}
$$
로 정한 $P_1$, $P_2 : [0, 1] \times [0, 1] \to [0, 1]$은 호모토피이므로 연속이다. [[maps-into-a-product|곱공간으로 가는 사상]]의 (4)의 (i)에 의해 $P(s, u) = (P_1(s, u), P_2(s, u))$로 정한 $P : [0, 1] \times [0, 1] \to [0, 1] \times [0, 1]$은 연속이고, [[composition-of-continuous-maps|연속함수의 합성]]에 의해 $\Phi = K \circ P$는 연속이다.

$\Phi$의 아래 변을 셈한다. $P(s, 0) = (\varphi_1(s), \varphi_2(s))$이다. $s \le \tfrac{1}{2}$이면 $\Phi(s, 0) = F(\gamma(2s), 0) = f(\gamma(2s))$이고, $s \ge \tfrac{1}{2}$이면 $\gamma(1) = x'$이므로 $\Phi(s, 0) = F(x', 2s - 1) = \alpha_{x'}(2s - 1)$이다. $(f \circ \gamma)(1) = f(x') = \alpha_{x'}(0)$이므로 경로 (3)에 의해 $(f \circ \gamma) \ast \alpha_{x'}$이 정의되고, 그 식과 비교하면 $\Phi(s, 0) = \bigl((f \circ \gamma) \ast \alpha_{x'}\bigr)(s)$이다.

위 변을 셈한다. $P(s, 1) = (\varphi_2(s), \varphi_1(s))$이다. $s \le \tfrac{1}{2}$이면 $\gamma(0) = x$이므로 $\Phi(s, 1) = F(x, 2s) = \alpha_x(2s)$이고, $s \ge \tfrac{1}{2}$이면 $\Phi(s, 1) = F(\gamma(2s - 1), 1) = g(\gamma(2s - 1))$이다. $\alpha_x(1) = g(x) = (g \circ \gamma)(0)$이므로 같은 방식으로 $\Phi(s, 1) = \bigl(\alpha_x \ast (g \circ \gamma)\bigr)(s)$이다.

옆 변을 셈한다. $\varphi_1(0) = \varphi_2(0) = 0$이므로 모든 $u$에서 $P(0, u) = (0, 0)$이고 $\Phi(0, u) = F(x, 0) = f(x)$이다. $\varphi_1(1) = \varphi_2(1) = 1$이므로 $P(1, u) = (1, 1)$이고 $\Phi(1, u) = F(x', 1) = g(x')$이다. 경로 (3)에 의해 두 연속 경로는 모두 $f(x)$에서 $g(x')$으로 간다. 따라서 $\Phi$는 $(f \circ \gamma) \ast \alpha_{x'}$에서 $\alpha_x \ast (g \circ \gamma)$로의 경로 호모토피이다. 류의 등식은 동치 (5)의 (ii)와 군양 (2)의 (i)에서 나온다.

**(2).** $a \in \pi_1(X, x_0)$이고 $\gamma \in a$라 하자. [[fundamental-group]]의 (1)에 의해 $\gamma$는 $x_0$에서의 닫힌 연속 경로이고 $a = [\gamma]$이다. (1)을 $x = x' = x_0$으로 쓰면 $[f \circ \gamma][\alpha] = [\alpha][g \circ \gamma]$이다. 군양 (3)–(5)로 계산하면($c$는 $g(x_0)$의 상수 연속 경로이다)
$$
\begin{aligned}
[g \circ \gamma] &= [c][g \circ \gamma] \\
&= [\alpha^-][\alpha][g \circ \gamma] \\
&= [\alpha^-][f \circ \gamma][\alpha]
\end{aligned}
$$
이다. 왼쪽은 $g_*(a)$이고, 밑점 (1)에 의해 오른쪽은 $\beta_\alpha([f \circ \gamma]) = \beta_\alpha(f_*(a))$이다. $\alpha$는 $f(x_0)$에서 $g(x_0)$으로 가므로 $\beta_\alpha$는 $\pi_1(Y, f(x_0))$에서 $\pi_1(Y, g(x_0))$으로 가고, 두 변의 정의역과 공역이 같다.

**(3).** $g(x_0) = F(x_0, 1) = f(x_0)$이다. 가정에 의해 $\alpha_{x_0}$은 $f(x_0)$의 상수 연속 경로이므로 [[change-of-base-point]]의 (6)에 의해 $\beta_{\alpha_{x_0}}$은 $\pi_1(Y, f(x_0))$ 위의 항등함수이고, (2)에 의해 $g_* = f_*$이다.

**(4).** $f$가 영호모토픽이면 $Y$의 점 $y_0$이 있어 $f$는 모든 값이 $y_0$인 상수함수 $k : X \to Y$와 호모토픽이다. $f$에서 $k$로의 호모토피를 하나 잡고 그 $x_0$에서의 자취를 $\alpha$라 하면, (2)를 $f$, $k$에 쓰면 $k_* = \beta_\alpha \circ f_*$이다. 유도 (6)에 의해 $k_*$는 자명한 준동형이다. $a \in \pi_1(X, x_0)$이면 $\beta_\alpha(f_*(a))$는 $\pi_1(Y, y_0)$의 항등원이고, 밑점 (3)에 의해 $f_*(a) = \beta_{\alpha^-}(\beta_\alpha(f_*(a)))$는 준동형 $\beta_{\alpha^-}$의 항등원에서의 값이므로 [[group-homomorphism|군 준동형]]의 (1)에 의해 $\pi_1(Y, f(x_0))$의 항등원이다. 따라서 $f_*$는 자명한 준동형이다.

**(5).** (2)에 의해 $g_* = \beta_\alpha \circ f_*$이고, 밑점 (3)에 의해 $\beta_\alpha$는 전단사이며 그 역함수 $\beta_{\alpha^-}$에 대하여 $f_* = \beta_{\alpha^-} \circ g_*$이다. [[composition-preserves-injectivity-and-surjectivity|합성과 단사·전사]]에 의해 $f_*$가 단사이면 $g_* = \beta_\alpha \circ f_*$는 단사이고, $g_*$가 단사이면 $f_* = \beta_{\alpha^-} \circ g_*$는 단사이다. 전사도 같은 방식이다. $f_*$와 $g_*$는 [[induced-homomorphism]]의 (2)에 의해 준동형이므로, 동형사상인 것은 전단사인 것과 같고 앞의 두 결론에서 나온다. 마지막으로 $f_*$가 자명한 준동형이면 모든 $a$에서 $g_*(a) = \beta_\alpha(f_*(a))$는 준동형 $\beta_\alpha$의 항등원에서의 값이므로 [[group-homomorphism|군 준동형]]의 (1)에 의해 항등원이고, 거꾸로 $g_*$가 자명한 준동형이면 같은 방식으로 $f_* = \beta_{\alpha^-} \circ g_*$도 자명한 준동형이다.

**(6).** $z_0 \in Z$라 하자. (4)를 $X = Y = Z$, $f = i_Z$로 쓰면 $z_0$에서의 $(i_Z)_* : \pi_1(Z, z_0) \to \pi_1(Z, z_0)$은 자명한 준동형이고, [[induced-homomorphism]]의 (3)에 의해 $(i_Z)_*$는 $\pi_1(Z, z_0)$ 위의 항등함수이다. 따라서 모든 $a \in \pi_1(Z, z_0)$에서 $a = (i_Z)_*(a)$는 항등원이다. $\pi_1(Z, z_0)$은 [[fundamental-group]]의 (3)에 의해 군이므로 항등원을 원소로 가지고, 그 원소는 항등원 하나뿐이다.
:::

## 예시와 반례

:::example[원의 반 바퀴 회전]
$\mathbb{T}$와 $e$, $e_0$은 [[circle-from-interval]]의 것이다. $F(z, t) = e(t/2)\,z$로 정한 $F : \mathbb{T} \times [0, 1] \to \mathbb{T}$를 보자. $(z, t)$를 $z$로, $e(t/2)$로 보내는 두 함수는 [[maps-into-a-product|곱공간으로 가는 사상]]의 (1)의 (i)과 연속함수의 합성에 의해 연속이고, [[continuity-of-complex-operations]]의 (3)에 의해 그 곱도 연속이다. [[modulus-of-complex-number]]의 (3)에 의해 $|e(t/2)\,z| = 1$이므로 값은 $\mathbb{T}$에 든다. $F(z, 0) = z$이고 $F(z, 1) = e(\tfrac{1}{2})\,z$이므로, $F$는 항등함수 $i_{\mathbb{T}}$에서 반 바퀴 회전 $\rho(z) = e(\tfrac{1}{2})\,z$로의 호모토피이다.

$1$에서의 자취는 $\alpha_1(t) = e(t/2)$이고, (2)와 [[induced-homomorphism]]의 (3)에 의해
$$
\rho_* = \beta_{\alpha_1} \circ (i_{\mathbb{T}})_* = \beta_{\alpha_1}
$$
이다. 직접 셈해도 맞는다. [[addition-law-of-complex-exponential]]의 (1)에 의해 $\rho(e_0(s)) = e(\tfrac{1}{2})\,e(s) = e(s + \tfrac{1}{2})$이므로 $\rho_*([e_0])$는 $s$를 $e(s + \tfrac{1}{2})$로 보내는 닫힌 연속 경로의 경로류이고, 이것은 [[change-of-base-point]]의 예시 '원 위에서 반 바퀴 돌아 밑점 바꾸기'에서 구한 $\beta_{\alpha_1}([e_0])$와 같다.
:::

:::counterexample[호모토픽한 두 사상의 유도 준동형은 공역부터 다를 수 있다]
$X = \{p\}$이고 $f, g : X \to \mathbb{R}$를 $f(p) = 0$, $g(p) = 1$로 정하자. [[homotopy-of-maps]]의 (6)에 의해 $0$에서 $1$로 가는 연속 경로가 있으므로 $f$는 $g$와 호모토픽이다. 그러나 $f_*$는 $\pi_1(\mathbb{R}, 0)$으로, $g_*$는 $\pi_1(\mathbb{R}, 1)$로 가고, [[fundamental-group]]의 반례 '밑점이 다르면 곱하지 않는다'에서 본 대로 이 두 군은 같은 집합이 아니다. 따라서 $f_*$와 $g_*$는 같은 함수가 아니다. (3)의 가정, 곧 호모토피가 밑점을 움직이지 않는다는 것을 빼면 "$f_* = g_*$"는 성립하지 않고, 남는 것은 (2)의 관계이다.
:::

## 확인 질문

:::check[$f$가 $g$와 호모토픽이고 $f(x_0) = g(x_0)$이며 $\pi_1(Y, f(x_0))$이 아벨군이면 $x_0$에서의 $f_*$와 $g_*$는 같은가?]
같다. 호모토피의 자취 $\alpha = \alpha_{x_0}$은 $f(x_0)$에서 $g(x_0) = f(x_0)$으로 가므로 $f(x_0)$에서의 닫힌 연속 경로이다. [[change-of-base-point]]의 (8)에 의해 $\pi_1(Y, f(x_0))$이 아벨군이면 $\beta_\alpha$는 항등함수이므로, (2)에 의해 $g_* = f_*$이다. 호모토피가 $x_0$을 움직여도 된다.
:::

:::check[항등함수 $i_X : X \to X$가 영호모토픽이면 $\pi_1(X, x_0)$에 대해 무엇을 말할 수 있는가?]
원소가 하나뿐이다. (6)을 $Z = X$, $z_0 = x_0$으로 쓴 것이다. (6)의 증명은 (4)에 의해 $(i_X)_*$가 자명한 준동형이고 [[induced-homomorphism]]의 (3)에 의해 $(i_X)_*$가 $\pi_1(X, x_0)$ 위의 항등함수라는 것을 맞대는 것이다.
:::
