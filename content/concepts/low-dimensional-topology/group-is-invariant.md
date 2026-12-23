---
title: 군은 불변량이다
title_en: The Group Is an Invariant
aliases: [매듭군의 불변성, 동치인 다이어그램의 군, 군으로의 준동형의 수, 거울상의 매듭군, invariance of the knot group, number of representations of a knot group, group of the mirror image]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "20F05"]
level: undergrad
summary: 동치인 두 다이어그램의 군은 동형이다. 움직임마다 표시를 고치는 대신, 색칠의 맞대응과 군의 보편 성질에서 동형을 얻는다. 거울상과 뒤집은 다이어그램의 군도 처음 군과 동형이므로 군만으로는 이들을 가르지 못한다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, group, group-homomorphism, group-isomorphism, group-presentation, changing-a-presentation, link-diagram, link-diagram-examples, reidemeister-moves, equivalence-of-link-diagrams, mirror-reverse-crossing-change, linking-number-examples, invariant-of-diagrams, quandle, quandle-coloring, colorings-are-invariant, group-of-a-link-diagram]
proof: full
sources:
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.4, p. 5; 1.5, pp. 5–6"
    checked: original
    note: "출처는 가우스 다이어그램의 군이 Figure 6 의 움직임에서 변하지 않는다는 것을 쉽게 확인할 수 있다고만 하고 확인을 적지 않는다. (1)의 셋째 문장이 이 주장이다. 이 항목은 움직임마다 표시를 고치지 않고, 모든 퀀들에서 정해지는 색칠의 맞대응을 켤레 퀀들에 써서 증명한다. 1.5절은 가우스 다이어그램의 화살을 모두 뒤집고 부호는 그대로 두는 조작과 불변량을 이어서 하면 다른 불변량이 될 수 있다고 하고, 이 방법으로 얻는 군을 아래 군이라 부른다. (4)와 같은 생각이다. 이 항목의 D^× 는 부호도 바꾸므로 출처의 조작을 한 다이어그램의 거울상이고, (3)의 (i)에 의해 두 군은 동형이다."
  - ref: przytycki-3-coloring
    loc: "Lemma 3.8 (a), (c), p. 17"
    checked: original
    note: "출처는 연환 다이어그램의 군이 라이데마이스터 움직임에서 유지된다는 것 (a)와, 성분 하나의 방향을 바꾸어도 군이 동형이며 그 성분의 생성원을 역원으로 보내면 된다는 것 (c)를 진술한다. (1)이 (a)와 같은 내용이고, (3)의 (ii)는 (c)에서 모든 성분의 방향을 한꺼번에 바꾼 경우이다."
  - ref: boden-virtual-knot-groups
    loc: "2절, Figure 5 바로 뒤의 문단, p. 6"
    checked: original
    note: "출처는 가상 매듭의 군이 Figure 1 의 모든 움직임에서, 또 그 그림의 금지된 움직임 (f1)에서도 변하지 않는다고 말한다. 이 항목은 이 강의의 세 움직임만 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[link-diagram|다이어그램]]의 군 $\operatorname{KG}(D)$와 함수 $\xi_D : E_D \to \operatorname{KG}(D)$는 [[group-of-a-link-diagram|다이어그램의 군]]의 것이고, 동치 $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], $D^-$, $D^{\mathsf r}$, $D^{\times}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], 불변량은 [[invariant-of-diagrams|불변량과 판정 방법]]의 것이다. $\operatorname{Conj}(G)$는 [[quandle|퀀들]], $\operatorname{QC}_Q(D)$는 [[quandle-coloring|퀀들 색칠]], 색칠의 맞대응은 [[colorings-are-invariant|색칠의 수는 불변량이다]]의 것이다. $D$, $E$는 다이어그램이고, $\nu$는 $D$의 다음 통과, $k$는 $D$의 교차점 없는 원의 개수이다.

1. (동치이면 동형) $\Phi$가 $D$에서 $E$로의 색칠의 맞대응이면
   $$
   \alpha \circ \xi_E = \Phi_{\operatorname{Conj}(\operatorname{KG}(D))}(\xi_D)
   $$
   인 준동형 $\alpha : \operatorname{KG}(E) \to \operatorname{KG}(D)$가 꼭 하나 있고, $\alpha$는 [[group-isomorphism|동형사상]]이다. 또 모든 군 $G$와 준동형 $f : \operatorname{KG}(D) \to G$에서 $\Phi_{\operatorname{Conj}(G)}(f \circ \xi_D) = f \circ \alpha \circ \xi_E$이다. 따라서 $D \sim E$이면 $\operatorname{KG}(D) \cong \operatorname{KG}(E)$이다.
2. (판정)
   - (i) $\operatorname{KG}(D)$와 $\operatorname{KG}(E)$가 동형이 아니면 $D$와 $E$는 동치가 아니다.
   - (ii) $G$가 유한군이면 준동형 $\operatorname{KG}(D) \to G$의 개수는 유한하고 $|\operatorname{QC}_{\operatorname{Conj}(G)}(D)|$와 같다. $D$에 이 개수를 정하는 규칙은 불변량이다.
3. (거울상과 뒤집기)
   - (i) 모든 변 $p$에서 $\xi_{D^-}(p)$를 $\xi_D(p)^{-1}$로 보내는 동형사상 $\operatorname{KG}(D^-) \to \operatorname{KG}(D)$가 꼭 하나 있다.
   - (ii) 모든 통과 $p$에서 $\xi_{D^{\mathsf r}}(p)$를 $\xi_D(\nu^{-1}(p))^{-1}$로, $1 \le i \le k$에서 $\xi_{D^{\mathsf r}}(i, w)$를 $\xi_D(i, w)^{-1}$로 보내는 동형사상 $\operatorname{KG}(D^{\mathsf r}) \to \operatorname{KG}(D)$가 꼭 하나 있다.
4. (교차점을 모두 바꾼 다이어그램의 군) $D \sim E$이면 $\operatorname{KG}(D^{\times}) \cong \operatorname{KG}(E^{\times})$이다. 따라서 $\operatorname{KG}(D) \cong \operatorname{KG}(E)$이더라도 $\operatorname{KG}(D^{\times})$와 $\operatorname{KG}(E^{\times})$가 동형이 아니면 $D$와 $E$는 동치가 아니다.
:::

:::english
The group $\operatorname{KG}(D)$ of a diagram and the function $\xi_D : E_D \to \operatorname{KG}(D)$ are as in the entry on the group of a link diagram, the equivalence $\sim$ as in the entry on equivalence of link diagrams, $D^-$, $D^{\mathsf r}$, $D^{\times}$ as in the entry on mirror images, reverses and crossing changes, and invariants as in the entry on invariants of diagrams. $\operatorname{Conj}(G)$ is as in the entry on quandles, $\operatorname{QC}_Q(D)$ as in the entry on quandle colorings, and correspondences of colorings as in the entry on the invariance of the number of colorings. $D$ and $E$ are diagrams, $\nu$ is the next-passage permutation of $D$ and $k$ is the number of circles without crossings of $D$.

1. (Equivalent diagrams have isomorphic groups) If $\Phi$ is a correspondence of colorings from $D$ to $E$, then there is exactly one homomorphism $\alpha : \operatorname{KG}(E) \to \operatorname{KG}(D)$ with
   $$
   \alpha \circ \xi_E = \Phi_{\operatorname{Conj}(\operatorname{KG}(D))}(\xi_D),
   $$
   and $\alpha$ is an isomorphism. Moreover $\Phi_{\operatorname{Conj}(G)}(f \circ \xi_D) = f \circ \alpha \circ \xi_E$ for every group $G$ and every homomorphism $f : \operatorname{KG}(D) \to G$. Hence $D \sim E$ implies $\operatorname{KG}(D) \cong \operatorname{KG}(E)$.
2. (Test)
   - (i) If $\operatorname{KG}(D)$ and $\operatorname{KG}(E)$ are not isomorphic, then $D$ and $E$ are not equivalent.
   - (ii) If $G$ is a finite group, the number of homomorphisms $\operatorname{KG}(D) \to G$ is finite and equal to $|\operatorname{QC}_{\operatorname{Conj}(G)}(D)|$. The rule assigning this number to $D$ is an invariant.
3. (Mirror image and reverse)
   - (i) There is exactly one isomorphism $\operatorname{KG}(D^-) \to \operatorname{KG}(D)$ sending $\xi_{D^-}(p)$ to $\xi_D(p)^{-1}$ for every edge $p$.
   - (ii) There is exactly one isomorphism $\operatorname{KG}(D^{\mathsf r}) \to \operatorname{KG}(D)$ sending $\xi_{D^{\mathsf r}}(p)$ to $\xi_D(\nu^{-1}(p))^{-1}$ for every passage $p$ and $\xi_{D^{\mathsf r}}(i, w)$ to $\xi_D(i, w)^{-1}$ for $1 \le i \le k$.
4. (The group of the diagram with all crossings changed) If $D \sim E$, then $\operatorname{KG}(D^{\times}) \cong \operatorname{KG}(E^{\times})$. Hence, even if $\operatorname{KG}(D) \cong \operatorname{KG}(E)$, the diagrams $D$ and $E$ are not equivalent whenever $\operatorname{KG}(D^{\times})$ and $\operatorname{KG}(E^{\times})$ are not isomorphic.
:::

## 직관

움직임을 하면 표시가 어떻게 바뀌는지 먼저 살펴봅시다. 고리 하나를 펴는 R1에서는 고리 안쪽 변의 생성원이 바깥 변의 생성원과 같다는 관계가 나옵니다. 자기 자신으로 켤레를 취하면 그대로이기 때문입니다. 그래서 그 생성원과 관계를 함께 지울 수 있습니다. 겹친 두 가닥을 떼는 R2에서는 아래 가닥의 가운데 토막이 $x^{-1}yx$이거나 $xyx^{-1}$이고, 겹친 곳을 빠져나오면 다시 $y$입니다. 가운데 토막의 생성원은 $x$와 $y$로 적히므로 지워도 됩니다. 세 가닥의 세모를 미는 R3에서는 맨 아래 가닥이 두 번 켤레를 취하는데, 순서를 바꾸어도 나온 결과가 같습니다. 양의 교차점 셋이면 $(xy)^{-1}z(xy)$를 두 가지로 셈한 것입니다.

이 이야기를 표시를 고치는 규칙으로 하나씩 적어도 증명이 됩니다. 그런데 앞 단원의 [[colorings-are-invariant|색칠의 맞대응]]이 이미 같은 계산을 모든 퀀들에서 해 놓았습니다. 군의 원소로 칠하는 색칠은 $\operatorname{KG}(D)$에서 나가는 준동형이므로, 모든 군으로 칠하는 방법이 준동형과 어울리게 짝지어지면 두 군은 동형일 수밖에 없습니다. 증명은 이 말을 등식으로 적은 것입니다.

(3)은 군이 잃어버리는 정보를 말해 줍니다. 생성원을 모두 역원으로 바꾸면 부호를 바꾼 관계가 됩니다. 그래서 다이어그램과 그 거울상은 군만으로는 구별할 수 없습니다. 반면 위와 아래를 모두 맞바꾼 $D^{\times}$의 군은 $\operatorname{KG}(D)$와 다를 수 있고, (4)는 그 군도 판정에 쓸 수 있다고 말합니다.

## 증명

:::idea
색칠의 맞대응은 $\xi_D$를 $E$의 색칠로, $\xi_E$를 $D$의 색칠로 옮긴다. 보편 성질이 이 두 색칠을 준동형으로 바꾸어 주고, 맞대응이 준동형과 맞는다는 등식이 두 준동형이 서로 역임을 준다.
:::

:::hint
$M = \operatorname{KG}(D)$, $N = \operatorname{KG}(E)$라 하고 $\Phi_{\operatorname{Conj}(M)}(\xi_D)$와 $\Phi_{\operatorname{Conj}(N)}^{-1}(\xi_E)$가 각각 무엇의 색칠인지 적어 보세요.
:::

:::hint
(3)에서는 색칠의 값을 모두 역원으로 바꾸면 어느 다이어그램의 색칠이 되는지 보고, 다이어그램의 군의 판정 (2)를 쓰세요.
:::

:::proof
**(1)** $M = \operatorname{KG}(D)$, $N = \operatorname{KG}(E)$로 두고, 군 $G$에서 $\Phi_{\operatorname{Conj}(G)}$를 $\Phi_G$로 줄여 쓰자. $\Phi_M(\xi_D)$는 $E$의 $\operatorname{Conj}(M)$-색칠이므로 다이어그램의 군의 1에 의해 $\alpha \circ \xi_E = \Phi_M(\xi_D)$인 준동형 $\alpha : N \to M$이 꼭 하나 있다. $\Phi_N^{-1}(\xi_E)$는 $D$의 $\operatorname{Conj}(N)$-색칠이므로 $\beta \circ \xi_D = \Phi_N^{-1}(\xi_E)$인 준동형 $\beta : M \to N$이 있다. 퀀들의 7의 (iii)에 의해 군 준동형은 켤레 퀀들 사이의 퀀들 준동형이므로 맞대응의 등식을 쓸 수 있다. 먼저
$$
\begin{aligned}
&\Phi_M(\alpha \circ \beta \circ \xi_D) \\
&\quad = \alpha \circ \Phi_N(\beta \circ \xi_D) \\
&\quad = \alpha \circ \xi_E = \Phi_M(\xi_D)
\end{aligned}
$$
이고 $\Phi_M$은 단사이므로 $\alpha \circ \beta \circ \xi_D = \xi_D$이다. 다이어그램의 군의 1에 의해 $\alpha \circ \beta$는 항등함수이다. 또
$$
\begin{aligned}
&\beta \circ \alpha \circ \xi_E = \beta \circ \Phi_M(\xi_D) \\
&\quad = \Phi_N(\beta \circ \xi_D) = \xi_E
\end{aligned}
$$
이므로 $\beta \circ \alpha$도 항등함수이다. 따라서 $\alpha$는 동형사상이다. 준동형 $f : M \to G$에서는 맞대응의 등식에 의해 $\Phi_G(f \circ \xi_D) = f \circ \Phi_M(\xi_D) = f \circ \alpha \circ \xi_E$이다. $D \sim E$이면 색칠의 수는 불변량이다의 1에 의해 $D$에서 $E$로의 색칠의 맞대응이 있으므로 마지막 문장이 성립한다.

**(2)** (i)는 (1)의 대우이다. (ii) 개수가 같다는 것은 다이어그램의 군의 1이고, $\operatorname{Conj}(G)$가 유한집합이므로 퀀들 색칠의 1에 의해 그 수는 유한하다. 불변량이라는 것은 색칠의 수는 불변량이다의 2이다.

**(3)** 군 $G$와 함수 $\lambda : E_D \to G$를 잡자.

(i) $D^-$는 $D$와 변과 다음 통과가 같고 부호가 $-\varepsilon_c$이다. $\lambda'(p) = \lambda(p)^{-1}$로 두자. $\lambda$의 (위 가닥)의 조건과 $\lambda'$의 (위 가닥)의 조건은 같다. $\lambda$가 $D$에서 (아래 가닥)의 조건
$$
\begin{aligned}
&\lambda(c_u) \\
&= \lambda(c_o)^{-\varepsilon_c}\, \lambda(\nu^{-1}(c_u))\, \lambda(c_o)^{\varepsilon_c}
\end{aligned}
$$
을 만족하는 것은, 양변의 역원을 취하고 $\lambda(c_o)^{\pm\varepsilon_c} = \lambda'(c_o)^{\mp\varepsilon_c}$를 넣으면
$$
\begin{aligned}
&\lambda'(c_u) \\
&= \lambda'(c_o)^{\varepsilon_c}\, \lambda'(\nu^{-1}(c_u))\, \lambda'(c_o)^{-\varepsilon_c}
\end{aligned}
$$
인 것과 같고, 이것은 $\lambda'$이 $D^-$에서 만족해야 하는 조건이다. 따라서 퀀들 색칠의 6에 의해 $\lambda$에 $\lambda'$을 대응시키는 $\theta_G$는 $\operatorname{QC}_{\operatorname{Conj}(G)}(D)$에서 $\operatorname{QC}_{\operatorname{Conj}(G)}(D^-)$로의 전단사이다. 준동형 $f : G \to G'$에서 $f(x^{-1}) = f(x)^{-1}$이므로 $\theta_{G'}(f \circ \lambda) = f \circ \theta_G(\lambda)$이다.

$v = \theta_M(\xi_D)$라 하자. 곧 $v(p) = \xi_D(p)^{-1}$이다. $\mu$가 $D^-$의 $\operatorname{Conj}(G)$-색칠이면, 준동형 $g : M \to G$에서 $g \circ v = \theta_G(g \circ \xi_D)$이므로 $g \circ v = \mu$인 것은 $g \circ \xi_D = \theta_G^{-1}(\mu)$인 것과 같고, 다이어그램의 군의 1에 의해 그런 $g$가 꼭 하나 있다. 따라서 다이어그램 $D^-$에 다이어그램의 군의 2를 $N = M$으로 쓸 수 있고, $\psi \circ \xi_{D^-} = v$인 동형사상 $\psi$가 꼭 하나 있다.

(ii) $D^{\mathsf r}$에서 통과 $q$로 들어오는 변은 $\nu(q)$이고 나가는 변은 $q$이며 부호는 $D$와 같다. $\lambda'(p) = \lambda(\nu^{-1}(p))^{-1}$($p$는 통과), $\lambda'(i, w) = \lambda(i, w)^{-1}$로 두면 $\lambda'(\nu(q)) = \lambda(q)^{-1}$이다. $D^{\mathsf r}$의 (위 가닥)의 조건 $\lambda'(\nu(c_o)) = \lambda'(c_o)$는 $\lambda(c_o) = \lambda(\nu^{-1}(c_o))$와 같다. 이것이 성립하면 $\lambda'(c_o) = \lambda(c_o)^{-1}$이고, $D^{\mathsf r}$의 (아래 가닥)의 조건 $\lambda'(c_u) = \lambda'(c_o)^{-\varepsilon_c}\lambda'(\nu(c_u))\lambda'(c_o)^{\varepsilon_c}$는
$$
\begin{aligned}
&\lambda(\nu^{-1}(c_u))^{-1} \\
&\ = \lambda(c_o)^{\varepsilon_c}\, \lambda(c_u)^{-1}\, \lambda(c_o)^{-\varepsilon_c}
\end{aligned}
$$
이다. 양변의 역원을 취하고 $\lambda(c_u)$에 관하여 풀면 $D$의 (아래 가닥)의 조건이다. $\nu$가 치환이므로 $\lambda$에 $\lambda'$을 대응시키는 함수는 $D$의 색칠에서 $D^{\mathsf r}$의 색칠로의 전단사이고, (i)에서와 같이 준동형과 맞는다. 나머지는 (i)와 같다.

**(4)** 거울상, 뒤집기, 교차점 바꾸기의 3에 의해 $D \sim E$이면 $D^{\times} \sim E^{\times}$이고, (1)을 쓴다.
:::

## 예시와 반례

:::example[겹친 두 가닥을 뗄 때의 생성원]
코드 (O1+ O2−)(U1+ U2−)의 다이어그램에서 위 성분의 생성원을 $x$, 변 $2_u$의 생성원을 $y$라 하면 변 $1_u$의 생성원은 $x^{-1}yx$이고, 교차점 2의 관계 $y = x(x^{-1}yx)x^{-1}$은 저절로 성립합니다. 남는 것은 $x$와 $y$로 된 자유군이고, 이것이 R2로 얻는 $\bigcirc\bigcirc$의 군입니다. $x_{1_u} = x^{-1}yx$라는 관계와 함께 생성원 $x_{1_u}$를 지운 것은 [[changing-a-presentation|표시 바꾸기]]의 (4)입니다.
:::

:::example[호프 연환과 그 거울상]
[[link-diagram-examples|호프 연환]]의 다이어그램 (O1+ U2+)(O2+ U1+)의 군은 $xy = yx$ 하나로 정한 아벨군이고, 거울상 (O1− U2−)(O2− U1−)의 관계도 $y = xyx^{-1}$, $x = yxy^{-1}$, 곧 $xy = yx$입니다. 두 군은 동형입니다. (3)의 (i)이 주는 동형사상은 두 생성원을 각각 그 역원으로 보냅니다.
:::

:::counterexample[두 군이 동형이라는 것만으로는 부족한 경우]
호프 연환과 그 거울상의 군은 동형이지만, 두 연결수가 앞의 것에서는 모두 $1$, 뒤의 것에서는 모두 $-1$이므로 두 다이어그램은 동치가 아닙니다([[linking-number-examples|연결수의 예]]의 (1)). (1)의 마지막 문장은 한쪽 방향의 말입니다. 군이 동형이라는 사실에서 동치라는 결론을 끌어낼 수는 없습니다.
:::

## 확인 질문

:::check[동형을 잇는 두 방법]
$D$와 $E$가 동치이고 움직임을 잇는 두 가지 다른 열이 있습니다. (1)의 $\alpha$는 두 열에서 같은가요?

**답.** 같다는 보장이 없습니다. 열마다 색칠의 맞대응 $\Phi$가 정해지고 $\alpha$는 $\Phi$에 따라 정해집니다. (1)이 말하는 것은 동형사상이 있다는 것이고, 어느 하나를 골라 주지는 않습니다. $D = E$일 때에도 항등함수가 아닌 자기동형이 나올 수 있습니다. 예컨대 호프 연환에서 교차점의 이름 $1$과 $2$를 맞바꾸는 동형은 두 성분의 생성원을 맞바꿉니다.
:::

:::check[거울상과 준동형의 수]
유한군 $G$에 대하여 $D$에서 센 준동형의 수로 $D$와 $D^-$를 가를 수 있나요?

**답.** 없습니다. (3)에 의해 두 군이 동형이고, 동형사상을 합성하면 두 군에서 $G$로 가는 준동형이 하나씩 짝지어지므로 개수가 같습니다.
:::

:::check[증명에서 움직임이 나오는 곳]
(1)의 증명에는 R1, R2, R3이라는 말이 한 번도 나오지 않습니다. 움직임에 관한 계산은 어디에 들어 있나요?

**답.** 동치인 두 다이어그램 사이에 색칠의 맞대응이 있다는 정리의 증명에 들어 있습니다. 거기서 움직임마다 색이 어떻게 옮겨지는지를 셈했고, R3에서는 자기 분배의 등식을 썼습니다. 켤레 퀀들에서 그 등식은 $c^{-1}(b^{-1}ab)c = (c^{-1}bc)^{-1}(c^{-1}ac)(c^{-1}bc)$입니다.
:::
