---
title: 구조의 동형과 같은 문장을 만족함
title_en: Isomorphic Structures Satisfy the Same Sentences
aliases: [구조의 동형, 동형인 구조, 구조의 동형사상, isomorphism of structures, isomorphic structures, isomorphism theorem]
kind: theorem
field: logic-foundations
msc: ["03C07"]
level: intro
summary: 같은 어휘의 두 구조 사이의 동형사상은 정의역 사이의 전단사로서 함수 기호의 해석과 바꿀 수 있고 관계 기호의 해석을 양쪽으로 지키는 것이다. 동형사상은 항의 값을 옮기고, 할당을 동형사상과 합성하면 만족이 그대로이며, 그래서 동형인 두 구조에서는 같은 문장이 참이다. 항등함수, 역함수, 합성은 동형사상이고, 전단사 하나로 구조를 다른 집합 위로 옮길 수 있다.
requires: [structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, term-and-first-order-formula, first-order-language, string-of-symbols, function, function-composition, composition-is-associative, inverse-function, injective-surjective-bijective, bijective-iff-inverse-is-a-function, composition-preserves-injectivity-and-surjectivity, recursion-theorem, finite-set, n-and-z-have-equal-cardinality, well-ordering-principle]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Isomorphic Structures 절, Definition elementarily equivalent, Definition isomorphism, Theorem 동형이면 기초적으로 동치, 증명, 연습문제, Definition automorphism, content/model-theory/basics/isomorphism.tex:26–128"
    checked: original
    note: "출처의 Definition isomorphism(isomorphism.tex:35–59)은 같은 언어의 두 구조에서 함수 h : |M| → |M′| 이 단사이고 전사이며 상수, 술어, 함수 기호의 해석을 지킬 때 M 과 M′ 이 동형이라 하고 기호 M ≃ M′ 로 적는다(\\simeq). Theorem thm:isom(61–110)은 동형이면 기초적으로 동치라는 것이고, 기초적 동치(26–33)는 모든 L-문장에서 참이 같다는 것으로 기호 ≡ 를 쓴다. 이 항목은 ≡ 와 그 이름을 정의로 두지 않고 (4)를 '같은 문장이 참'이라는 낱말로 진술한다. 초등 동치 ≡ 는 '이론과 초등 동치'가, 구조의 자기동형사상은 '타르스키–보트 판정'이 정의한다. 출처의 증명은 할당 h∘s 를 써서 항에 대한 주장 a(이 항목의 (2))를 귀납으로 증명하고, 논리식에 대한 주장 b(이 항목의 (3))는 'Part (b) is left as an exercise'(106행)로 두며, 연습문제(112–117)가 동형사상의 다섯 조건이 어디에 쓰이는지 밝혀 b 를 증명하라고 한다. 이 항목의 (3)의 증명에서 전사가 양화사의 경우에, 관계 기호의 조건이 원자 논리식에, 단사가 같음 기호에 쓰인다. 출처 119–122행은 자기 자신으로의 동형사상을 자기동형사상(automorphism)이라 부르고, 이 항목은 그 이름을 두지 않는다. 기호 ≅ 는 출처의 ≃ 대신 쓴다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Open Logic 의 오식·증명 없음 대조, 설명 글의 경계 경우 한 문장 수정). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
어휘, 항 기호, 관계 기호, 자리수는 [[first-order-language|1차 언어]]의 것이고, $M$-항, $M$-논리식, 문장은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 기호열과 $D^{\{1, \dots, k\}}$는 [[string-of-symbols|기호열]]과 [[structure-for-a-language|L-구조]]의 것이다. 구조와 해석의 표기는 L-구조의 것이고, 할당, $t^{\mathfrak{M}}[s]$, $\mathfrak{M} \models A[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이며, $t^{\mathfrak{M}}$, $\mathfrak{M} \models A$, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 합성 $g \circ f$, 항등함수 $i_D$, 역함수 $h^{-1}$은 [[function-composition|함수의 합성]]과 [[inverse-function|역함수]]의 것이다. 아래에서 $M$은 어휘이고, $\mathfrak{M} = (D, I)$, $\mathfrak{M}' = (D', I')$, $\mathfrak{M}'' = (D'', I'')$은 $M$-구조이다.

**옮긴 열.** 함수 $h : D \to D'$과 $D$ 위의 길이 $k$인 기호열 $w$에서, 합성 $h \circ w$는 $D'$ 위의 길이 $k$인 기호열이고 $h \circ \langle a_1, \dots, a_k \rangle = \langle h(a_1), \dots, h(a_k) \rangle$이며 $h \circ \varepsilon = \varepsilon$이다.

**동형.** [[injective-surjective-bijective|전단사]] $h : D \to D'$이 다음 두 조건을 만족하면 $h$를 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 **동형사상**(isomorphism)이라 한다.

- (a) $M$의 모든 $k$자리 항 기호 $f$와 모든 $w \in D^{\{1, \dots, k\}}$에서 $h(I(f)(w)) = I'(f)(h \circ w)$이다. 곧 $k \ge 1$이면 $h(f^{\mathfrak{M}}(a_1, \dots, a_k)) = f^{\mathfrak{M}'}(h(a_1), \dots, h(a_k))$이고, $0$자리 항 기호 $c$에서는 $h(c^{\mathfrak{M}}) = c^{\mathfrak{M}'}$이다.
- (b) $M$의 모든 $k$자리 관계 기호 $R$과 모든 $w \in D^{\{1, \dots, k\}}$에서 $w \in R^{\mathfrak{M}}$인 것은 정확히 $h \circ w \in R^{\mathfrak{M}'}$일 때이다.

$\mathfrak{M}$에서 $\mathfrak{M}'$으로의 동형사상이 있을 때 $\mathfrak{M}$과 $\mathfrak{M}'$이 **동형**(isomorphic)이라 하고 $\mathfrak{M} \cong \mathfrak{M}'$으로 쓴다. 기호 $\cong$는 군의 동형, 그래프의 동형 등에도 쓰는 같은 모양의 기호이고, 놓인 대상이 구조이면 이 뜻이다.

다음이 성립한다.

1. (항등, 역, 합성) $i_D$는 $\mathfrak{M}$에서 $\mathfrak{M}$으로의 동형사상이다. $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 동형사상이면 $h^{-1}$은 $\mathfrak{M}'$에서 $\mathfrak{M}$으로의 동형사상이다. $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로, $h'$이 $\mathfrak{M}'$에서 $\mathfrak{M}''$으로의 동형사상이면 $h' \circ h$는 $\mathfrak{M}$에서 $\mathfrak{M}''$으로의 동형사상이다. 그래서 $\mathfrak{M} \cong \mathfrak{M}$이고, $\mathfrak{M} \cong \mathfrak{M}'$이면 $\mathfrak{M}' \cong \mathfrak{M}$이며, $\mathfrak{M} \cong \mathfrak{M}'$이고 $\mathfrak{M}' \cong \mathfrak{M}''$이면 $\mathfrak{M} \cong \mathfrak{M}''$이다.

아래 (2)–(4)에서 $h$는 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 동형사상이고 $s$는 $D$ 위의 할당이다. $h \circ s$는 $D'$ 위의 할당이다.

2. (항의 값) 모든 $M$-항 $t$에서 $h(t^{\mathfrak{M}}[s]) = t^{\mathfrak{M}'}[h \circ s]$이다. 특히 닫힌 $M$-항 $t$에서 $h(t^{\mathfrak{M}}) = t^{\mathfrak{M}'}$이다.
3. (만족) 모든 $M$-논리식 $A$에서 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M}' \models A[h \circ s]$일 때이다.
4. (같은 문장이 참이다) 모든 $M$-문장 $A$에서 $\mathfrak{M} \models A$인 것은 정확히 $\mathfrak{M}' \models A$일 때이다. 그래서 $M$-문장의 집합 $\Gamma$에서 $\mathfrak{M} \models \Gamma$인 것은 정확히 $\mathfrak{M}' \models \Gamma$일 때이다. 이것은 $\mathfrak{M} \cong \mathfrak{M}'$이기만 하면 성립한다.
5. (구조 옮기기) $\mathfrak{M} = (D, I)$가 $M$-구조이고 $h : D \to E$가 전단사이면, $E$를 정의역으로 하는 $M$-구조 $(E, J)$로서 $h$가 $\mathfrak{M}$에서 $(E, J)$로의 동형사상인 것이 정확히 하나 있다. 그 $J$는 $M$의 $k$자리 항 기호 $f$와 $v \in E^{\{1, \dots, k\}}$에서 $J(f)(v) = h(I(f)(h^{-1} \circ v))$이고, $k$자리 관계 기호 $R$에서 $J(R) = \{h \circ w : w \in I(R)\}$이다.
:::

:::english
Let $\mathfrak{M} = (D, I)$ and $\mathfrak{M}' = (D', I')$ be $M$-structures. An **isomorphism** from $\mathfrak{M}$ to $\mathfrak{M}'$ is a bijection $h : D \to D'$ with $h(I(f)(w)) = I'(f)(h \circ w)$ for every $k$-place term symbol $f$ and every $w \in D^{\{1, \dots, k\}}$, and $w \in R^{\mathfrak{M}}$ iff $h \circ w \in R^{\mathfrak{M}'}$ for every relation symbol $R$. We write $\mathfrak{M} \cong \mathfrak{M}'$ if there is one.

1. Identities, inverses and composites of isomorphisms are isomorphisms.
2. $h(t^{\mathfrak{M}}[s]) = t^{\mathfrak{M}'}[h \circ s]$ for every term $t$ and assignment $s$.
3. $\mathfrak{M} \models A[s]$ iff $\mathfrak{M}' \models A[h \circ s]$ for every formula $A$.
4. Isomorphic structures make the same sentences true and are models of the same sets of sentences.
5. Every bijection $h : D \to E$ carries $\mathfrak{M}$ to a unique structure on $E$ for which $h$ is an isomorphism.
:::

## 증명

:::idea
동형사상은 원소의 이름을 바꿀 뿐 구조를 바꾸지 않습니다. $\mathfrak{M}$에서 할당 $s$로 계산한 것을 $h$로 옮기면 $\mathfrak{M}'$에서 할당 $h \circ s$로 계산한 것과 같다는 것을 항과 논리식의 짜임새를 따라 귀납법으로 보입니다. 함수 기호의 조건이 항의 값을, 관계 기호의 조건이 원자 논리식을, 단사가 같음 기호를, 전사가 양화사를 맡습니다.
:::

:::hint
- 양화사의 경우에는 $(h \circ s)[h(a)/x] = h \circ (s[a/x])$를 씁니다. 두 할당을 $x$와 $x$가 아닌 변수에서 따로 비교하면 됩니다.
- $\mathfrak{M}' \models (\forall x B)[h \circ s]$는 $D'$의 모든 원소 $b$에 대한 말입니다. $h$가 전사이므로 그런 $b$는 모두 어떤 $a \in D$의 $h(a)$입니다.
:::

:::proof
먼저 쓰는 사실을 적는다. $w$가 $D$ 위의 길이 $k$인 기호열, 곧 $\{1, \dots, k\}$에서 $D$로의 함수이면 [[function-composition|함수의 합성]]에 의해 $h \circ w$는 $\{1, \dots, k\}$에서 $D'$으로의 함수이고 $i$번째 값이 $h(w(i))$이다. 그래서 옮긴 열의 두 등식이 성립한다($k = 0$이면 정의역이 공집합이다). 합성은 [[composition-is-associative|합성의 결합법칙]]에 의해 결합적이므로 $(h' \circ h) \circ w = h' \circ (h \circ w)$이다. 전단사 $h$에서 [[bijective-iff-inverse-is-a-function|전단사와 역함수]]에 의해 $h^{-1} : D' \to D$는 전단사이고 $h \circ h^{-1} = i_{D'}$, $h^{-1} \circ h = i_D$이다([[inverse-function|역함수]]). 그래서 $D'$ 위의 열 $v$에서 $h \circ (h^{-1} \circ v) = v$이고, $D$ 위의 열 $w$에서 $h^{-1} \circ (h \circ w) = w$이다.

**(1)** $i_D$는 전단사이고 $i_D \circ w = w$이므로 (a), (b)가 바로 성립한다.

$h^{-1}$이 동형사상임을 보인다. $f$가 $k$자리 항 기호이고 $v \in D'^{\{1, \dots, k\}}$이면 $w = h^{-1} \circ v$로 둘 때 $h \circ w = v$이므로 $h$의 조건 (a)에 의해 $h(I(f)(w)) = I'(f)(v)$이다. 양변에 $h^{-1}$을 쓰면 $I(f)(h^{-1} \circ v) = h^{-1}(I'(f)(v))$이고, 이것이 $h^{-1}$의 조건 (a)이다. $R$이 관계 기호이면 $h$의 조건 (b)에 의해 $h^{-1} \circ v \in R^{\mathfrak{M}}$인 것은 정확히 $h \circ (h^{-1} \circ v) = v \in R^{\mathfrak{M}'}$일 때이고, 이것이 $h^{-1}$의 조건 (b)이다.

$h' \circ h$는 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]에 의해 전단사이다. 조건 (a)는
$$
\begin{aligned}
&(h' \circ h)(I(f)(w)) \\
&= h'\bigl(I'(f)(h \circ w)\bigr) \\
&= I''(f)\bigl(h' \circ (h \circ w)\bigr)
\end{aligned}
$$
이고 마지막 열은 $(h' \circ h) \circ w$이다. 조건 (b)는 $w \in R^{\mathfrak{M}}$인 것이 정확히 $h \circ w \in R^{\mathfrak{M}'}$일 때이고, 이것이 정확히 $h' \circ (h \circ w) \in R^{\mathfrak{M}''}$일 때라는 것이다. 끝 문장은 이 셋에서 나온다.

**(2)** 항에 대한 귀납법([[term-and-first-order-formula|항과 1차 논리식]]의 (2))으로, 모든 $M$-항 $t$가 "모든 할당 $s$에서 $h(t^{\mathfrak{M}}[s]) = t^{\mathfrak{M}'}[h \circ s]$"라는 성질을 가짐을 보인다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (1)을 쓴다. $t = \langle x \rangle$이면 왼쪽은 $h(s(x))$, 오른쪽은 $(h \circ s)(x) = h(s(x))$이다. $t = \langle c \rangle$이고 $c$가 $0$자리 항 기호이면 왼쪽은 $h(c^{\mathfrak{M}})$, 오른쪽은 $c^{\mathfrak{M}'}$이고 조건 (a)에 의해 같다. $t = f t_1 \dots t_k$이고 $k \ge 1$이면 귀납 가정과 조건 (a)에 의해
$$
\begin{aligned}
&h\bigl(f^{\mathfrak{M}}(t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s])\bigr) \\
&= f^{\mathfrak{M}'}\bigl(h(t_1^{\mathfrak{M}}[s]), \dots, h(t_k^{\mathfrak{M}}[s])\bigr) \\
&= f^{\mathfrak{M}'}\bigl(t_1^{\mathfrak{M}'}[h \circ s], \dots, t_k^{\mathfrak{M}'}[h \circ s]\bigr)
\end{aligned}
$$
이다. 닫힌 항에 대한 것은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)에 의해 값이 할당에 기대지 않으므로 이것의 특별한 경우이다.

**(3)** 먼저 $a \in D$와 변수 $x$에서 $(h \circ s)[h(a)/x] = h \circ (s[a/x])$이다. 두 할당은 $x$에서 값이 모두 $h(a)$이고, $x$가 아닌 변수 $y$에서 값이 모두 $h(s(y))$이기 때문이다(항의 값과 만족의 (3)의 (i)).

논리식에 대한 귀납법으로, 모든 $M$-논리식 $A$가 "모든 할당 $s$에서 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M}' \models A[h \circ s]$일 때"라는 성질을 가짐을 보인다. 만족의 조건은 항의 값과 만족의 (2)이다.

- $A = \bot$이면 두 쪽 모두 성립하지 않는다.
- $A = R t_1 \dots t_k$이면 $w = \langle t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s] \rangle$에서 (2)에 의해 $h \circ w = \langle t_1^{\mathfrak{M}'}[h \circ s], \dots, t_k^{\mathfrak{M}'}[h \circ s] \rangle$이고, 조건 (b)에 의해 $w \in R^{\mathfrak{M}}$인 것은 정확히 $h \circ w \in R^{\mathfrak{M}'}$일 때이다.
- $A$가 $t_1 \doteq t_2$이면, $h$가 단사이므로 $t_1^{\mathfrak{M}}[s] = t_2^{\mathfrak{M}}[s]$인 것은 정확히 $h(t_1^{\mathfrak{M}}[s]) = h(t_2^{\mathfrak{M}}[s])$일 때이고, (2)에 의해 이것은 $t_1^{\mathfrak{M}'}[h \circ s] = t_2^{\mathfrak{M}'}[h \circ s]$이다.
- $A = \neg B$나 $(B \ast C)$이면 두 쪽의 조건은 $B$, $C$의 만족으로 같은 모양으로 정해지고 귀납 가정에 의해 같다.
- $A = \forall x B$라 하자. $\mathfrak{M} \models A[s]$이고 $b \in D'$이면, $h$가 전사이므로 $b = h(a)$인 $a \in D$가 있다. $\mathfrak{M} \models B[s[a/x]]$이므로 귀납 가정에 의해 $\mathfrak{M}' \models B[h \circ (s[a/x])]$이고, 이 할당은 $(h \circ s)[b/x]$이다. 그래서 $\mathfrak{M}' \models A[h \circ s]$이다. 거꾸로 $\mathfrak{M}' \models A[h \circ s]$이고 $a \in D$이면 $\mathfrak{M}' \models B[(h \circ s)[h(a)/x]]$, 곧 $\mathfrak{M}' \models B[h \circ (s[a/x])]$이므로 귀납 가정에 의해 $\mathfrak{M} \models B[s[a/x]]$이다.
- $A = \exists x B$이면, $\mathfrak{M} \models B[s[a/x]]$인 $a \in D$가 있을 때 $b = h(a)$가 $\mathfrak{M}' \models B[(h \circ s)[b/x]]$를 주고, 거꾸로 그런 $b \in D'$이 있으면 $b = h(a)$인 $a$가 $\mathfrak{M} \models B[s[a/x]]$를 준다.

**(4)** 할당 $s$를 하나 잡는다(항의 값과 만족의 (4)). 만족은 자유변수의 값으로 정해진다의 (3)에 의해 문장 $A$에서 $\mathfrak{M} \models A$인 것은 정확히 $\mathfrak{M} \models A[s]$일 때이고, $\mathfrak{M}' \models A$인 것은 정확히 $\mathfrak{M}' \models A[h \circ s]$일 때이다. 그래서 (3)에서 나온다. $\Gamma$에 대한 것은 원소마다 이것을 쓴 것이다.

**(5)** $J$의 정의에서, $v \in E^{\{1, \dots, k\}}$이면 $h^{-1} \circ v \in D^{\{1, \dots, k\}}$이므로 $J(f)(v) = h(I(f)(h^{-1} \circ v)) \in E$이고, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $J(f)$는 $E^{\{1, \dots, k\}}$에서 $E$로의 함수이며 $J$는 $M$에서 정의된 함수이다. $J(R)$은 $E^{\{1, \dots, k\}}$의 부분집합이다. 그래서 $(E, J)$는 $M$-구조이다. 조건 (a): $w \in D^{\{1, \dots, k\}}$에서 $J(f)(h \circ w) = h(I(f)(h^{-1} \circ (h \circ w))) = h(I(f)(w))$이다. 조건 (b): $w \in I(R)$이면 정의에 의해 $h \circ w \in J(R)$이고, 거꾸로 $h \circ w = h \circ w_0$인 $w_0 \in I(R)$이 있으면 양변에 $h^{-1}$을 합성해 $w = w_0 \in I(R)$이다.

하나뿐임: $(E, J')$에서도 $h$가 동형사상이면, $v \in E^{\{1, \dots, k\}}$에서 $w = h^{-1} \circ v$로 두어 조건 (a)에 의해 $J'(f)(v) = J'(f)(h \circ w) = h(I(f)(w)) = J(f)(v)$이다. 조건 (b)에 의해 $v \in J'(R)$인 것은 정확히 $w \in I(R)$일 때이고, 이것은 정확히 $v = h \circ w \in J(R)$일 때이다. [[function|함수]]와 [[structure-for-a-language|L-구조]]의 (2)에 의해 두 구조는 같다.
:::

## 예시와 반례

이 절에서 $\dot{<}$는 두 자리 관계 기호 $R^2_1$이고, 어휘 $\{\dot{<}\}$의 구조는 정의역과 그 위의 두 자리 관계 하나로 정해집니다. 정수의 순서 $<$를 해석으로 쓰는 구조를 (정의역, $<$)로 적습니다.

:::example[하나씩 밀어 옮기기]
$\mathbb{Z}_{\ge 0}$에서 $\mathbb{N}$으로의 함수 $h(n) = n + 1$은 전단사이고(값 $n + 1$은 양의 정수이고, 양의 정수 $m$은 $m - 1 \ge 0$의 값입니다), $m < n$인 것은 정확히 $m + 1 < n + 1$일 때입니다(두 방향 모두 [[well-ordering-principle|정렬 원리]]의 (Z7)로 $1$이나 $-1$을 더한 것입니다). 그래서 $h$는 $(\mathbb{Z}_{\ge 0}, <)$에서 $(\mathbb{N}, <)$로의 동형사상이고, (4)에 의해 두 구조에서 같은 $\{\dot{<}\}$-문장이 참입니다. 예컨대 가장 작은 원소가 있다는 문장 $\exists x_1 \forall x_2\, \neg x_2 \mathrel{\dot{<}} x_1$은 앞 구조에서 $x_1$의 값 $0$으로 참이고, 뒤 구조에서는 $1$이 같은 일을 합니다.
:::

:::counterexample[가장 작은 원소가 없는 순서]
$(\mathbb{Z}, <)$와 $(\mathbb{Z}_{\ge 0}, <)$는 동형이 아닙니다. 문장 $\exists x_1 \forall x_2\, \neg x_2 \mathrel{\dot{<}} x_1$은 $(\mathbb{Z}_{\ge 0}, <)$에서 참이지만, $(\mathbb{Z}, <)$에서는 어떤 정수 $a$를 $x_1$의 값으로 주어도 $x_2$의 값 $a - 1$이 $a - 1 < a$를 만족하므로(정렬 원리의 (Z7), (Z8)) 거짓입니다. 동형이었다면 (4)에 의해 이 문장의 참이 같았을 것입니다. 두 정의역 사이에는 전단사가 있지만([[n-and-z-have-equal-cardinality|ℕ 과 ℤ 의 크기가 같다는 정리]]와 위 예의 $h$를 합성하면 됩니다), 그 가운데 조건 (b)를 만족하는 것은 없다는 뜻입니다.
:::

## 확인 질문

:::check[정의역이 $\{1\}$ 인 $\{R^1_1\}$-구조 둘은 늘 동형인가?]
아닙니다. 정의역 $\{1\}$ 위의 전단사는 $i_{\{1\}}$ 하나뿐이고, $R^1_1$을 $\emptyset$으로 해석한 구조와 $\{\langle 1 \rangle\}$로 해석한 구조 사이에서는 조건 (b)가 $\langle 1 \rangle$에서 깨집니다. 문장 $\exists x_1\, R^1_1(x_1)$이 한쪽에서만 참입니다.
:::

:::check[전단사라는 조건을 빼고 (a), (b)만 요구하면 (4)가 성립하는가?]
아닙니다. 빈 어휘에서는 (a), (b)가 조건을 주지 않으므로 $\{1\}$에서 $\{1, 2\}$로의 함수 $h(1) = 1$이 두 조건을 만족하지만, 문장 $\forall x_1 \forall x_2\, x_1 \doteq x_2$는 $(\{1\}, \emptyset)$에서 참이고 $(\{1, 2\}, \emptyset)$에서 거짓입니다. 증명에서 전사는 양화사의 경우에 쓰입니다.
:::

:::check[$\mathfrak{M} \cong \mathfrak{M}'$ 이고 $\mathfrak{M}$ 의 정의역이 원소를 $3$개 가지면 $\mathfrak{M}'$ 의 정의역은?]
원소를 $3$개 갖습니다. 동형사상은 정의역 사이의 전단사이므로 [[finite-set]]의 (F4)에서 나옵니다.
:::
