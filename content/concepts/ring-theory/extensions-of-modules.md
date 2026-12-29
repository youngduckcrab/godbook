---
title: 가군의 확대와 Ext¹
title_en: Extensions of Modules and Ext¹
aliases: [가군의 확대, 확대의 류, 확대의 동치, 동치인 확대, 확대의 분류, extension of modules, class of an extension, equivalent extensions, module extension]
kind: theorem
field: ring-theory
msc: ["13D07", "16E30"]
level: undergrad
summary: "양 끝이 N 과 M 인 짧은 완전열을 M 의 N 에 의한 확대라 한다. M 이 유한생성일 때 확대마다 Ext¹ 의 원소 하나를 정하고, 두 확대가 동치인 것과 그 원소가 같은 것이 같음을 보인다. 모든 원소가 확대에서 나오고, 0 은 갈라지는 확대에 해당한다. 소수 p 에서 ℤ_p 의 ℤ_p 에 의한 확대를 모두 정한다."
requires: [integers-modulo-n, prime-number, bezout-identity, module, module-homomorphism, generated-submodule, quotient-module, direct-sum-of-modules, exact-sequence-of-modules, five-lemma, split-exact-sequence, module-of-homomorphisms, left-exactness-of-hom, schanuel-lemma, first-ext-module]
proof: full
sources:
  - ref: stacks-project-homology
    loc: "Extensions 절(Section 010I), Definition 010J, homology.tex:1262–1291; Definition 010K, homology.tex:1298–1308; 확대의 당기기와 밀기, homology.tex:1321–1374; Lemma 05E2, homology.tex:1417–1455"
    checked: original
    note: "확대와 확대의 준동형의 정의가 010J 이다. 출처는 확대의 동형류 전체의 집합으로 Ext 를 정하지만(010K), 이 항목은 확대 전체를 집합으로 모으지 않고 확대마다 류를 정한다. (4)의 확대는 유한 자유 표시를 f 를 따라 민 것이다. 05E2 의 증명은 출처에서 생략되고 연결 사상을 확대의 당기기와 밀기로 만든다는 힌트만 있다."
  - ref: stacks-project-more-algebra
    loc: "Lemma 0AUL, more-algebra.tex:13736–13750"
    checked: original
    note: "확대로 정한 Ext 와 분해로 정한 Ext¹ 이 자연스럽게 동형이라는 진술이고, 증명은 출처에서 생략된다. (2)–(5)가 M 이 유한생성일 때 이 진술에 해당한다."
  - ref: stacks-project-algebra
    loc: "An application of Ext groups 절(Section 02HN), lemma-split-injection-after-completion 의 증명, algebra.tex:18168–18183"
    checked: original
    note: "짧은 완전열에서 자유 분해의 준동형을 가운데 가군으로 올리고 그것이 유도하는 준동형의 류를 Ext¹ 에서 잡아, 그 류가 0 인 것이 완전열이 갈라지는 것과 같다고 적는다. (2)의 (i)에서 류를 정하는 방법과 (5)의 첫 문장이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $M_1$, $N$, $N_1$이 $R$-가군이며 $M$과 $M_1$은 [[generated-submodule|유한생성]]이라 하자. $R$-준동형, 동형사상, 항등함수는 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것, 갈라진다는 말은 [[split-exact-sequence|갈라지는 짧은 완전열]]의 것, 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. $\operatorname{ModHom}$은 [[module-of-homomorphisms|준동형의 가군]]의 $\operatorname{ModHom}_R$을 줄인 것이다. 유한 자유 표시, $\operatorname{Ext}_\varepsilon(N)$, 류 $[f]_\varepsilon$, $u^*_{\varepsilon_1,\varepsilon}$, $\operatorname{Ext}_\varepsilon(\psi)$, $\delta_\varepsilon$과 "$\operatorname{Ext}^1_R(M, N)$"이라는 글자는 [[first-ext-module|유한생성 가군의 Ext¹]]의 것이다. $\varepsilon : 0 \to K \xrightarrow{j} F \xrightarrow{p} M \to 0$은 $M$의, $\varepsilon_1 : 0 \to K_1 \xrightarrow{j_1} F_1 \xrightarrow{p_1} M_1 \to 0$은 $M_1$의 유한 자유 표시이다.

**확대.** 짧은 완전열
$$
\xi :\ 0 \to N \xrightarrow{\ \alpha\ } E \xrightarrow{\ \beta\ } M \to 0
$$
을 $M$의 $N$에 의한 **확대**(extension)라 한다. 가군 $E$만이 아니라 $\alpha$와 $\beta$까지 정해야 확대 하나가 정해진다. $\xi' : 0 \to N \xrightarrow{\alpha'} E' \xrightarrow{\beta'} M \to 0$도 $M$의 $N$에 의한 확대일 때, $\theta \circ \alpha = \alpha'$이고 $\beta' \circ \theta = \beta$인 $R$-준동형 $\theta : E \to E'$이 있으면 $\xi$가 $\xi'$과 **동치**(equivalent)라 한다.

1. (동치) 위와 같은 $\theta$는 늘 동형사상이다. 모든 확대는 자신과 동치이고, $\xi$가 $\xi'$과 동치이면 $\xi'$은 $\xi$와 동치이며, $\xi$가 $\xi'$과, $\xi'$이 $\xi''$과 동치이면 $\xi$는 $\xi''$과 동치이다.
2. (확대의 류) $\xi$가 $M$의 $N$에 의한 확대라 하자. $\beta \circ g = p$이고 $\alpha \circ f = g \circ j$인 $R$-준동형 $g : F \to E$와 $f : K \to N$의 순서쌍 $(g, f)$를 $\xi$의 **$\varepsilon$-쌍**이라 하자.
   - (i) $\xi$의 $\varepsilon$-쌍이 있고, $[f]_\varepsilon \in \operatorname{Ext}_\varepsilon(N)$은 모든 $\varepsilon$-쌍 $(g, f)$에서 같다. 이 원소를 $\varepsilon$에 관한 $\xi$의 **류**라 하고 $[\xi]_\varepsilon$으로 쓴다.
   - (ii) $f' \in \operatorname{ModHom}(K, N)$이고 $[f']_\varepsilon = [\xi]_\varepsilon$이면 $(g', f')$이 $\xi$의 $\varepsilon$-쌍인 $g'$이 있다.
   - (iii) $\delta_\varepsilon : \operatorname{ModHom}(M, M) \to \operatorname{Ext}_\varepsilon(N)$이 짧은 완전열 $\xi$의 연결 준동형이면 $[\xi]_\varepsilon = \delta_\varepsilon(i_M)$이다.
   - (iv) (확대 사이의 준동형) $\xi_1 : 0 \to N_1 \xrightarrow{\alpha_1} E_1 \xrightarrow{\beta_1} M_1 \to 0$이 $M_1$의 $N_1$에 의한 확대이고, $R$-준동형 $\psi : N \to N_1$, $\theta : E \to E_1$, $u : M \to M_1$이 $\theta \circ \alpha = \alpha_1 \circ \psi$, $\beta_1 \circ \theta = u \circ \beta$를 만족하면
     $$
     \operatorname{Ext}_\varepsilon(\psi)([\xi]_\varepsilon) = u^*_{\varepsilon_1,\varepsilon}([\xi_1]_{\varepsilon_1})
     $$
     이다. 특히 $\varepsilon'$도 $M$의 유한 자유 표시이면 비교 동형사상 $(i_M)^*_{\varepsilon',\varepsilon}$은 $[\xi]_{\varepsilon'}$을 $[\xi]_\varepsilon$으로 보낸다.
3. (동치의 판정) $\xi$와 $\xi'$이 $M$의 $N$에 의한 확대이면, 둘이 동치인 것은 정확히 $[\xi]_\varepsilon = [\xi']_\varepsilon$일 때이다. $\varepsilon$은 $M$의 어느 유한 자유 표시여도 된다.
4. (모든 류가 나온다) $f \in \operatorname{ModHom}(K, N)$이면 $W_f = \{(-f(k), j(k)) : k \in K\}$는 $N \oplus F$의 부분가군이다. $E_f = (N \oplus F)/W_f$로 두면, $\alpha_f(y) = (y, 0) + W_f$와 $\beta_f((y, x) + W_f) = p(x)$로 정한
   $$
   \xi_f :\ 0 \to N \xrightarrow{\ \alpha_f\ } E_f \xrightarrow{\ \beta_f\ } M \to 0
   $$
   은 $M$의 $N$에 의한 확대이고 $[\xi_f]_\varepsilon = [f]_\varepsilon$이다. 따라서 $\operatorname{Ext}_\varepsilon(N)$의 모든 원소는 어떤 확대의 류이다.
5. (갈라지는 확대) $[\xi]_\varepsilon = 0$인 것은 정확히 $\xi$가 갈라질 때이다. 따라서 $\operatorname{Ext}^1_R(M, N)$이 영가군인 것은 정확히 $M$의 $N$에 의한 모든 확대가 갈라질 때이다.
6. ($\mathbb{Z}_p$의 $\mathbb{Z}_p$에 의한 확대) $p$가 [[prime-number|소수]]이고 $R = \mathbb{Z}$, $M = N = \mathbb{Z}_p$라 하자. $\mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]]이고 $x$의 류를 $[x]_n$으로 쓴다. $\varepsilon$은 $j(x) = px$, $\pi(x) = [x]_p$로 정한 유한 자유 표시 $0 \to \mathbb{Z} \xrightarrow{j} \mathbb{Z} \xrightarrow{\pi} \mathbb{Z}_p \to 0$이다. $c \in \{1, \dots, p - 1\}$에 대하여 $\alpha([x]_p) = [px]_{p^2}$, $\beta_c([x]_{p^2}) = [cx]_p$로 두자.
   - (i) $[f]_\varepsilon$을 $f(1)$로 보내는 함수 $\operatorname{Ext}_\varepsilon(\mathbb{Z}_p) \to \mathbb{Z}_p$는 동형사상이다.
   - (ii) $\xi_c : 0 \to \mathbb{Z}_p \xrightarrow{\alpha} \mathbb{Z}_{p^2} \xrightarrow{\beta_c} \mathbb{Z}_p \to 0$은 확대이고, (i)의 동형사상은 $[\xi_c]_\varepsilon$을 $c\,b = [1]_p$인 $b \in \mathbb{Z}_p$로 보낸다.
   - (iii) $\mathbb{Z}_p$의 $\mathbb{Z}_p$에 의한 모든 확대는 갈라지거나, $\xi_1, \dots, \xi_{p-1}$ 가운데 정확히 하나와 동치이다. 갈라지는 확대의 가운데 가군은 $\mathbb{Z}_p \oplus \mathbb{Z}_p$와 동형이고, 갈라지지 않는 확대의 가운데 가군은 $\mathbb{Z}_{p^2}$과 동형이다. 따라서 $p \ge 3$이면 $\xi_1$과 $\xi_2$는 가운데 가군이 같지만 동치가 아니다.

(3)과 (4)는 확대마다 $\operatorname{Ext}_\varepsilon(N)$의 원소가 하나 정해지고, 동치인 확대끼리만 같은 원소를 가지며, 모든 원소가 이렇게 나온다는 말이다. $M$의 $N$에 의한 확대 전체나 그 동치류 전체를 집합으로 모으지는 않는다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, let $M$, $M_1$, $N$, $N_1$ be $R$-modules, and suppose $M$ and $M_1$ are finitely generated. $R$-homomorphisms, isomorphisms and identity functions are those of module homomorphisms, short exact sequences are those of exact sequences of modules, splitting is that of split short exact sequences, and direct sums are those of the finite direct sum of modules. $\operatorname{ModHom}$ abbreviates $\operatorname{ModHom}_R$ of the module of homomorphisms. Finite free presentations, $\operatorname{Ext}_\varepsilon(N)$, the class $[f]_\varepsilon$, $u^*_{\varepsilon_1,\varepsilon}$, $\operatorname{Ext}_\varepsilon(\psi)$, $\delta_\varepsilon$ and the expression "$\operatorname{Ext}^1_R(M, N)$" are those of the first Ext module of a finitely generated module. $\varepsilon : 0 \to K \xrightarrow{j} F \xrightarrow{p} M \to 0$ is a finite free presentation of $M$ and $\varepsilon_1 : 0 \to K_1 \xrightarrow{j_1} F_1 \xrightarrow{p_1} M_1 \to 0$ is one of $M_1$.

**Extensions.** A short exact sequence
$$
\xi :\ 0 \to N \xrightarrow{\ \alpha\ } E \xrightarrow{\ \beta\ } M \to 0
$$
is called an **extension** of $M$ by $N$. An extension is determined not by the module $E$ alone but by $E$ together with $\alpha$ and $\beta$. If $\xi' : 0 \to N \xrightarrow{\alpha'} E' \xrightarrow{\beta'} M \to 0$ is also an extension of $M$ by $N$, we say that $\xi$ is **equivalent** to $\xi'$ if there is an $R$-homomorphism $\theta : E \to E'$ with $\theta \circ \alpha = \alpha'$ and $\beta' \circ \theta = \beta$.

1. (Equivalence) Such a $\theta$ is always an isomorphism. Every extension is equivalent to itself; if $\xi$ is equivalent to $\xi'$, then $\xi'$ is equivalent to $\xi$; and if $\xi$ is equivalent to $\xi'$ and $\xi'$ to $\xi''$, then $\xi$ is equivalent to $\xi''$.
2. (The class of an extension) Let $\xi$ be an extension of $M$ by $N$. An ordered pair $(g, f)$ of $R$-homomorphisms $g : F \to E$ and $f : K \to N$ with $\beta \circ g = p$ and $\alpha \circ f = g \circ j$ is called an **$\varepsilon$-pair** of $\xi$.
   - (i) $\xi$ has an $\varepsilon$-pair, and $[f]_\varepsilon \in \operatorname{Ext}_\varepsilon(N)$ is the same for all $\varepsilon$-pairs $(g, f)$. This element is called the **class** of $\xi$ with respect to $\varepsilon$ and is written $[\xi]_\varepsilon$.
   - (ii) If $f' \in \operatorname{ModHom}(K, N)$ and $[f']_\varepsilon = [\xi]_\varepsilon$, then there is a $g'$ such that $(g', f')$ is an $\varepsilon$-pair of $\xi$.
   - (iii) If $\delta_\varepsilon : \operatorname{ModHom}(M, M) \to \operatorname{Ext}_\varepsilon(N)$ is the connecting homomorphism of the short exact sequence $\xi$, then $[\xi]_\varepsilon = \delta_\varepsilon(i_M)$.
   - (iv) (Homomorphisms between extensions) If $\xi_1 : 0 \to N_1 \xrightarrow{\alpha_1} E_1 \xrightarrow{\beta_1} M_1 \to 0$ is an extension of $M_1$ by $N_1$ and the $R$-homomorphisms $\psi : N \to N_1$, $\theta : E \to E_1$, $u : M \to M_1$ satisfy $\theta \circ \alpha = \alpha_1 \circ \psi$ and $\beta_1 \circ \theta = u \circ \beta$, then
     $$
     \operatorname{Ext}_\varepsilon(\psi)([\xi]_\varepsilon) = u^*_{\varepsilon_1,\varepsilon}([\xi_1]_{\varepsilon_1}).
     $$
     In particular, if $\varepsilon'$ is also a finite free presentation of $M$, the comparison isomorphism $(i_M)^*_{\varepsilon',\varepsilon}$ sends $[\xi]_{\varepsilon'}$ to $[\xi]_\varepsilon$.
3. (Criterion for equivalence) If $\xi$ and $\xi'$ are extensions of $M$ by $N$, they are equivalent if and only if $[\xi]_\varepsilon = [\xi']_\varepsilon$. Here $\varepsilon$ may be any finite free presentation of $M$.
4. (Every class occurs) If $f \in \operatorname{ModHom}(K, N)$, then $W_f = \{(-f(k), j(k)) : k \in K\}$ is a submodule of $N \oplus F$. With $E_f = (N \oplus F)/W_f$, the sequence
   $$
   \xi_f :\ 0 \to N \xrightarrow{\ \alpha_f\ } E_f \xrightarrow{\ \beta_f\ } M \to 0
   $$
   given by $\alpha_f(y) = (y, 0) + W_f$ and $\beta_f((y, x) + W_f) = p(x)$ is an extension of $M$ by $N$, and $[\xi_f]_\varepsilon = [f]_\varepsilon$. Hence every element of $\operatorname{Ext}_\varepsilon(N)$ is the class of some extension.
5. (Split extensions) $[\xi]_\varepsilon = 0$ if and only if $\xi$ splits. Hence $\operatorname{Ext}^1_R(M, N)$ is a zero module if and only if every extension of $M$ by $N$ splits.
6. (Extensions of $\mathbb{Z}_p$ by $\mathbb{Z}_p$) Let $p$ be a prime number, $R = \mathbb{Z}$ and $M = N = \mathbb{Z}_p$. $\mathbb{Z}_n$ is the integers modulo $n$, and the class of $x$ is written $[x]_n$. Let $\varepsilon$ be the finite free presentation $0 \to \mathbb{Z} \xrightarrow{j} \mathbb{Z} \xrightarrow{\pi} \mathbb{Z}_p \to 0$ given by $j(x) = px$, $\pi(x) = [x]_p$. For $c \in \{1, \dots, p - 1\}$ put $\alpha([x]_p) = [px]_{p^2}$ and $\beta_c([x]_{p^2}) = [cx]_p$.
   - (i) The function $\operatorname{Ext}_\varepsilon(\mathbb{Z}_p) \to \mathbb{Z}_p$ sending $[f]_\varepsilon$ to $f(1)$ is an isomorphism.
   - (ii) $\xi_c : 0 \to \mathbb{Z}_p \xrightarrow{\alpha} \mathbb{Z}_{p^2} \xrightarrow{\beta_c} \mathbb{Z}_p \to 0$ is an extension, and the isomorphism of (i) sends $[\xi_c]_\varepsilon$ to the $b \in \mathbb{Z}_p$ with $c\,b = [1]_p$.
   - (iii) Every extension of $\mathbb{Z}_p$ by $\mathbb{Z}_p$ either splits or is equivalent to exactly one of $\xi_1, \dots, \xi_{p-1}$. The middle module of a split extension is isomorphic to $\mathbb{Z}_p \oplus \mathbb{Z}_p$, and that of a non-split extension is isomorphic to $\mathbb{Z}_{p^2}$. Hence if $p \ge 3$, then $\xi_1$ and $\xi_2$ have the same middle module but are not equivalent.

(3) and (4) say that each extension determines one element of $\operatorname{Ext}_\varepsilon(N)$, that only equivalent extensions have the same element, and that every element arises in this way. We do not collect all extensions of $M$ by $N$, or all their equivalence classes, into a set.
:::

## 직관

부분가군 $N$과 몫 $M$을 알 때 가운데 $E$는 어떤 것이 있을까요? 가장 단순한 답은 $N \oplus M$입니다. $\mathbb{Z}_4$처럼 $\mathbb{Z}_2$와 $\mathbb{Z}_2$가 다르게 이어진 것도 있습니다. 이 항목은 이어 붙이는 방법을 $\operatorname{Ext}_\varepsilon(N)$의 원소로 셉니다.

$M$을 $F/K$로 적었다고 합시다. $F$에는 기저가 있으므로 $p : F \to M$을 $g : F \to E$로 올릴 수 있습니다. $M$에서 $0$이 되는 관계식 $k \in K$를 $E$로 올려 보면 $0$이 아닐 수 있고, 그 값은 $N$ 안에 있습니다. 관계식마다 $N$에서 얼마나 어긋나는지를 적은 것이 $f : K \to N$입니다. 올림 $g$를 바꾸면 $f$도 바뀌지만, 바뀌는 만큼은 $F$ 전체에서 정해진 준동형이어서 류는 그대로입니다. $f$를 $0$으로 만들 수 있으면 $M$이 $E$ 안으로 들어가 갈라집니다.

거꾸로 어긋남 $f$를 먼저 정해도 됩니다. $N$과 $F$를 나란히 놓고 관계식 $k$를 $0$ 대신 $f(k)$와 같게 만들면 (4)의 $E_f$가 됩니다.

(6)은 가운데 가군과 확대가 다른 말임을 보여 줍니다. $\xi_1$과 $\xi_2$의 가운데는 둘 다 $\mathbb{Z}_{p^2}$이지만, $N$과 $M$을 항등함수로 고정한 채 둘을 잇는 준동형이 없습니다. $M$의 자기동형사상까지 허락하면 서로 옮길 수 있습니다. 그래서 $\operatorname{Ext}^1$의 원소의 개수는 가운데 가군의 가짓수와 다릅니다.

확대라는 말은 여러 곳에서 쓰입니다. 이 항목의 확대는 가군의 짧은 완전열입니다. $R = \mathbb{Z}$이면 가운데가 아벨군인 확대만 셉니다. [[split-extension|군의 짧은 완전열과 갈라짐]]의 확대는 가운데가 아벨군이 아니어도 되므로 더 넓은 말입니다. 체를 더 큰 체로 넓히는 체의 확대, 텐서곱으로 스칼라를 바꾸는 [[extension-of-scalars|스칼라의 확대]]와는 다른 뜻입니다.

## 증명

:::idea
짧은 완전열 $\xi$에서 $i_M$을 연결 준동형으로 보내는 계산을 원소로 적은 것이 류이다. 같은 류의 두 확대에서는 $\varepsilon$-쌍을 같은 $f$로 맞출 수 있고, $E$의 원소는 모두 $\alpha(y) + g(x)$ 꼴이므로 이 꼴을 따라 $E$에서 $E'$으로 가는 준동형을 정한다.
:::

:::hint
$\varepsilon$-쌍 $(g, f)$에서 $\alpha(y) + g(x) = 0$인 $(y, x) \in N \oplus F$는 어떤 것인가?
:::

:::hint
$[\xi]_\varepsilon = 0$이면 $f = 0$인 $\varepsilon$-쌍이 있다. 그때 $g$는 $F/j(K)$에서 정해진다.
:::

:::proof
**(1)** 두 짧은 완전열 사이에서 $i_N$, $\theta$, $i_M$은 [[five-lemma|다섯 보조정리]]의 (4)의 조건을 만족하고 $i_N$과 $i_M$이 동형사상이므로 그 (iii)에 의해 $\theta$도 동형사상이다. $\theta = i_E$로 첫째 말이, $\theta^{-1}$로 둘째 말이, 합성으로 셋째 말이 나온다.

**(2)** (i)과 (iii). 유한생성 가군의 Ext¹의 (5)를 짧은 완전열 $\xi$와 $g = i_M$에 쓰면, 그 (i)의 쌍은 정확히 $\beta \circ g = i_M \circ p = p$이고 $\alpha \circ f = g \circ j$인 $(g, f)$, 곧 $\xi$의 $\varepsilon$-쌍이다. 따라서 $\varepsilon$-쌍이 있고 $[f]_\varepsilon = \delta_\varepsilon(i_M)$은 모두 같다.

(ii) $(g, f)$가 $\varepsilon$-쌍이면 $[f']_\varepsilon = [f]_\varepsilon$이므로 $f' - f = t \circ j$인 $R$-준동형 $t : F \to N$이 있다. $g' = g + \alpha \circ t$로 두면 $\beta \circ \alpha$가 영 준동형이므로 $\beta \circ g' = p$이고, $g' \circ j = \alpha \circ f + \alpha \circ t \circ j = \alpha \circ f'$이다.

(iv) $(g, f)$가 $\xi$의 $\varepsilon$-쌍, $(g_1, f_1)$이 $\xi_1$의 $\varepsilon_1$-쌍이라 하고, $h : F \to F_1$이 $p_1 \circ h = u \circ p$인 $R$-준동형, $h_K : K \to K_1$이 [[schanuel-lemma|샤누엘 보조정리]]의 (5)의 (ii)의 것이라 하자. 그러면
$$
\begin{aligned}
\beta_1 \circ (g_1 \circ h) &= p_1 \circ h = u \circ p, \\
\beta_1 \circ (\theta \circ g) &= u \circ \beta \circ g = u \circ p
\end{aligned}
$$
이므로 $g_1 \circ h - \theta \circ g$의 값은 모두 $\operatorname{Ker} \beta_1 = \operatorname{Ran} \alpha_1$에 속한다. $\alpha_1$이 단사이므로 $g_1 \circ h - \theta \circ g = \alpha_1 \circ t$인 $R$-준동형 $t : F \to N_1$이 있다. $j$를 합성하면
$$
\begin{aligned}
&\alpha_1 \circ t \circ j \\
&\quad = g_1 \circ j_1 \circ h_K - \theta \circ \alpha \circ f \\
&\quad = \alpha_1 \circ (f_1 \circ h_K - \psi \circ f)
\end{aligned}
$$
이고, $\alpha_1$이 단사이므로 $f_1 \circ h_K - \psi \circ f = t \circ j$이다. 따라서 $[\psi \circ f]_\varepsilon = [f_1 \circ h_K]_\varepsilon$이고 이것이 진술의 등식이다. "특히"는 $\xi_1 = \xi$, $\varepsilon_1 = \varepsilon'$이고 세 준동형이 모두 항등함수인 경우이다.

**(3)** $\xi$가 $\xi'$과 동치이면 (2)의 (iv)를 $\varepsilon_1 = \varepsilon$, $\psi = i_N$, $u = i_M$에 쓴다. $\operatorname{Ext}_\varepsilon(i_N)$과 $(i_M)^*_{\varepsilon,\varepsilon}$은 항등함수이므로 $[\xi]_\varepsilon = [\xi']_\varepsilon$이다.

거꾸로 두 류가 같다고 하고 $(g, f)$를 $\xi$의 $\varepsilon$-쌍이라 하자. (2)의 (ii)에 의해 $(g', f)$가 $\xi'$의 $\varepsilon$-쌍인 $g'$이 있다. $e \in E$이면 $p$가 전사이므로 $p(x) = \beta(e)$인 $x \in F$가 있고, $\beta(e - g(x)) = 0$이므로 $e - g(x) = \alpha(y)$인 $y \in N$이 있다. 곧 $E$의 모든 원소는 $\alpha(y) + g(x)$ 꼴이다. $\alpha(y) + g(x) = 0$이면 $\beta$를 적용하여 $p(x) = 0$이므로 $x = j(k)$인 $k \in K$가 있고, $\alpha(y + f(k)) = 0$이므로 $y = -f(k)$이다. 그러면
$$
\begin{aligned}
&\alpha'(y) + g'(x) \\
&\quad = -\alpha'(f(k)) + g'(j(k)) = 0
\end{aligned}
$$
이다. 따라서 $\alpha(y) + g(x)$를 $\alpha'(y) + g'(x)$로 보내는 함수 $\theta : E \to E'$이 잘 정의되고 $R$-준동형이다. $x = 0$으로 두면 $\theta \circ \alpha = \alpha'$이고, $\beta'(\alpha'(y) + g'(x)) = p(x) = \beta(\alpha(y) + g(x))$이므로 $\beta' \circ \theta = \beta$이다.

**(4)** $W_f$는 $k$를 $(-f(k), j(k))$로 보내는 $R$-준동형 $K \to N \oplus F$의 상이므로 부분가군이다. $\alpha_f$는 포함 $N \to N \oplus F$와 [[quotient-module|몫가군]]의 표준 준동형의 합성이므로 $R$-준동형이다. $p(j(k)) = 0$이므로 $(y, x)$를 $p(x)$로 보내는 준동형은 $W_f$에서 $0$이고, 따라서 $\beta_f$가 잘 정의되며 $R$-준동형이다. $p$가 전사이므로 $\beta_f$도 전사이다.

$(y, 0) \in W_f$이면 $j(k) = 0$이고 $y = -f(k)$인 $k$가 있고, $j$가 단사이므로 $k = 0$, $y = 0$이다. 따라서 $\alpha_f$는 단사이다. $\beta_f \circ \alpha_f$는 영 준동형이다. $p(x) = 0$이면 $x = j(k)$인 $k \in K$가 있고, $(y, x) - (-f(k), j(k)) = (y + f(k), 0)$이므로 $(y, x) + W_f = \alpha_f(y + f(k))$이다. 그러므로 $\operatorname{Ker} \beta_f = \operatorname{Ran} \alpha_f$이고, $\xi_f$는 확대이다.

$g(x) = (0, x) + W_f$로 두면 $\beta_f \circ g = p$이다. $k \in K$이면 $(0, j(k)) - (f(k), 0) \in W_f$이므로 $g(j(k)) = \alpha_f(f(k))$이다. 따라서 $(g, f)$는 $\xi_f$의 $\varepsilon$-쌍이다.

**(5)** $s$가 $\xi$의 단면이면 $\beta \circ s \circ p = p$이고 $s \circ p \circ j$는 영 준동형이므로 $(s \circ p, 0)$은 $\varepsilon$-쌍이고 $[\xi]_\varepsilon = 0$이다. 거꾸로 $[\xi]_\varepsilon = 0$이면 (2)의 (ii)에 의해 $(g, 0)$이 $\varepsilon$-쌍인 $g$가 있다. $g \circ j$가 영 준동형이므로 [[left-exactness-of-hom|준동형 가군의 왼쪽 완전성]]의 (1)에 의해 $g = s \circ p$인 $R$-준동형 $s : M \to E$가 있다. $\beta \circ s \circ p = p$이고 $p$가 전사이므로 $\beta \circ s = i_M$이다. 둘째 문장은 이것과 (4)에서 나온다.

**(6)** (i) 준동형의 가군의 (3)의 (i)에 의해 $f$를 $f(1)$로 보내는 함수 $\operatorname{ModHom}(\mathbb{Z}, \mathbb{Z}_p) \to \mathbb{Z}_p$는 동형사상이다. $h : \mathbb{Z} \to \mathbb{Z}_p$가 $\mathbb{Z}$-준동형이면 $(h \circ j)(1) = p\,h(1) = [0]_p$이므로 $\operatorname{Ran} j^* = \{0\}$이고, 몫가군의 (5)에 의해 (i)이 나온다.

(ii) $\alpha$와 $\beta_c$는 잘 정의된 $\mathbb{Z}$-준동형이다. $p^2 \mid px$이면 $p \mid x$이므로 $\alpha$는 단사이다. $p \nmid c$이므로 [[bezout-identity|베주 항등식]]에 의해 $cb' + pq = 1$인 정수 $b'$, $q$가 있고, 이 $b'$에서 $[cb']_p = [1]_p$이다. $\beta_c([b'x]_{p^2}) = [x]_p$이므로 $\beta_c$는 전사이다. $p \mid cx$이면 $x = cb'x + pqx$이므로 $p \mid x$이다. 따라서 $\operatorname{Ker} \beta_c$는 $[px']_{p^2}$ 꼴의 원소 전체, 곧 $\operatorname{Ran} \alpha$이다. $g(x) = [b'x]_{p^2}$, $f(x) = [b'x]_p$로 두면 $\beta_c \circ g = \pi$이고 $g(j(x)) = [pb'x]_{p^2} = \alpha(f(x))$이므로 $(g, f)$는 $\varepsilon$-쌍이고 $f(1) = [b']_p$이다. $cb = [1]_p$인 $b \in \mathbb{Z}_p$는 양변에 $b'$을 곱하면 $b = [b']_p$ 하나뿐이다.

(iii) (ii)의 $b$는 $[0]_p$가 아니다. $cb = [1]_p$이고 $c'b = [1]_p$이면 $[c]_p = cc'b = [c']_p$이고, $c, c' \in \{1, \dots, p - 1\}$이므로 $c = c'$이다. 따라서 $\xi_1, \dots, \xi_{p-1}$의 류는 (i)에 의해 $0$이 아닌 서로 다른 $p - 1$개의 원소이고, $\operatorname{Ext}_\varepsilon(\mathbb{Z}_p)$의 원소는 $p$개이므로 $0$이 아닌 원소가 여기에 한 번씩 모두 나온다. (3)과 (5)에 의해 첫째 문장이 나온다. 갈라지는 확대의 가운데 가군은 갈라지는 짧은 완전열의 (1)에 의해 $\mathbb{Z}_p \oplus \mathbb{Z}_p$와 동형이고, 갈라지지 않는 확대의 가운데 가군은 (1)에 의해 $\mathbb{Z}_{p^2}$과 동형이다. $p \ge 3$이면 $1$과 $2$는 $\{1, \dots, p - 1\}$의 서로 다른 원소이므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_4$의 $\mathbb{Z}$에 의한 확대]
$j(x) = 4x$이고 $p(x) = [x]$인 $\mathbb{Z}_4$의 유한 자유 표시를 씁시다. $f(1) = c$이면 $E_f = (\mathbb{Z} \oplus \mathbb{Z})/W_f$이고 $W_f$는 $(-c, 4)$가 생성합니다. 류는 $c$를 $4$로 나눈 나머지로 정해지므로 $c = 0, 1, 2, 3$의 네 가지입니다.

$c = 0$이면 $E_f \cong \mathbb{Z} \oplus \mathbb{Z}_4$이고 갈라집니다. $c = 1$이면 $(y, x)$를 $4y + x$로 보내는 전사 준동형 $\mathbb{Z} \oplus \mathbb{Z} \to \mathbb{Z}$의 핵이 $W_f$이므로 $E_f \cong \mathbb{Z}$이고, $\alpha_f$는 $y$를 $4y$로 보내는 것이 됩니다. $c = 3$이면 $4y + 3x$로 같은 계산을 하여 역시 $\mathbb{Z}$를 얻습니다. $c = 2$이면 $(-2, 4) = 2(-1, 2)$입니다. $(y, x)$를 $(2y + x, [y])$로 보내는 전사 준동형 $\mathbb{Z} \oplus \mathbb{Z} \to \mathbb{Z} \oplus \mathbb{Z}_2$의 핵은 $x = -2y$이고 $y$가 짝수인 것 전체, 곧 $W_f$이므로 $E_f \cong \mathbb{Z} \oplus \mathbb{Z}_2$입니다. 네 확대는 서로 동치가 아니지만 가운데 가군은 세 가지뿐입니다.
:::

:::example[$\xi_c$의 류를 원소로 따라가기]
$p = 5$, $c = 2$라 합시다. $\beta_2([x]_{25}) = [2x]_5$이므로 $\mathbb{Z}$의 $1$을 올린 $g(1)$은 $[2 \cdot g(1)]_5 = [1]_5$이어야 하고, $g(1) = [3]_{25}$로 둘 수 있습니다. 관계식 $5 = j(1)$을 올리면 $g(5) = [15]_{25} = \alpha([3]_5)$이므로 $f(1) = [3]_5$입니다. $2 \cdot 3 = 6$이므로 (6)의 (ii)와 맞습니다. 올림을 $g(1) = [8]_{25}$로 바꾸면 $g(5) = [40]_{25} = [15]_{25}$이고 류는 그대로입니다.
:::

:::counterexample[한쪽만 맞는 동형사상으로는 동치가 아니다]
$p \ge 3$일 때 (6)의 $\xi_1$과 $\xi_2$에서 $\mathbb{Z}_{p^2}$의 항등함수 $\theta$는 $\theta \circ \alpha = \alpha$를 만족합니다. 그러나 $\beta_2 \circ \theta = \beta_2$는 $\beta_1$과 다릅니다. $\theta([x]) = [ax]$인 다른 준동형으로 바꾸어 $\beta_2 \circ \theta = \beta_1$, 곧 $[2a]_p = [1]_p$이 되게 하면 이번에는 $\theta(\alpha([1]_p)) = [pa]_{p^2}$이 $\alpha([1]_p) = [p]_{p^2}$과 다릅니다. 같아지려면 $[a]_p = [1]_p$이어야 하기 때문입니다. 두 조건을 함께 만족하는 $a$는 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_2$의 $\mathbb{Z}_3$에 의한 확대는 어떤 것이 있는가?]
유한생성 가군의 Ext¹의 (7)에 의해 $\operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_3)$은 $\mathbb{Z}_1$과 동형이고 영가군입니다. (5)에 의해 모든 확대가 갈라지고, 가운데 가군은 $\mathbb{Z}_3 \oplus \mathbb{Z}_2$와 동형입니다. 여기서 확대는 $\mathbb{Z}$-가군의 짧은 완전열이므로 가운데는 아벨군입니다.
:::

:::check[$M$이 유한생성 사영 가군이면 $M$의 확대는 어떤가?]
유한생성 가군의 Ext¹의 (6)에 의해 모든 $N$에서 $\operatorname{Ext}^1_R(M, N)$이 영가군이므로, (5)에 의해 $M$의 모든 확대가 갈라집니다. 거꾸로 모든 $N$에서 $M$의 $N$에 의한 확대가 모두 갈라지면 같은 두 사실에 의해 $M$은 사영 가군입니다.
:::
