---
title: 함수의 집합 C
title_en: The Class of Functions C
aliases: [집합 C, 함수족 C, 합성과 정칙 최소화로 만든 함수, class C, the functions C]
kind: definition
field: logic-foundations
msc: ["03D20", "03F30"]
level: undergrad
summary: 영함수, 다음 수 함수, 사영, 덧셈, 곱셈, 같음의 특성함수에서 출발해 합성과 정칙인 함수의 최소화만으로 만드는 함수 전체를 C 로 정의한다. C 의 원소는 모두 재귀 함수이다. 원시 재귀가 없어도 C 는 논리 연산, 유계 한정, 증인이 늘 있는 관계의 최소화에 대해 닫혀 있고, 칸토어 짝짓기와 나머지와 괴델의 β 함수를 품으며, β 함수로 값의 열을 한 수에 담아 원시 재귀를 흉내 내므로 원시 재귀 함수를 모두 품는다. 그 결과와 일반 재귀 함수가 재귀 함수와 같다는 것으로, C 가 재귀 함수 전체와 같다는 것도 보인다.
requires: [primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, partial-functions-of-several-variables, unbounded-minimization, partial-recursive-function, decidable-set-and-relation, general-recursive-equals-recursive, closure-under-operations, godel-beta-function-lemma, division-and-primes-are-primitive-recursive, division-theorem, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Representability in Q 장, The Functions C 절, content/incompleteness/representability-in-q/c.tex:10–36; Simulating Primitive Recursion 절, Lemma prim-rec 와 그 증명, content/incompleteness/representability-in-q/prim-rec.tex:10–57; The Beta Function Lemma 절, β 를 기본 함수에서 만드는 문단과 문제, content/incompleteness/representability-in-q/beta-function.tex:112–149, 174–179; Computable Functions are Representable in Q 절, 정리의 증명, content/incompleteness/representability-in-q/comp-representable.tex:16–28"
    checked: original
    note: "C 의 정의는 출처 c.tex:12–26 과 같은 집합이다. 출처는 'the smallest set of functions containing' 여섯 함수 'and closed under' 합성과 'unbounded search, applied to regular functions' 로 적고, 이 항목은 규칙의 집합 R_C 에 대한 닫힘으로 적는다. 출처의 영함수는 basic-representable.tex:33 에서 1자리 함수 Zero(x) = 0 이고, 이 항목의 Zero 는 원시 재귀 함수 항목의 0자리 함수이다. (1)(iii)은 출처의 'Clearly everything in C is recursive, since plus, times, and χ= are'(c.tex:33–34)를 진술하고 증명한 것이다. (2)(vi)은 출처의 Lemma prim-rec(prim-rec.tex:25–31)와 그 증명(33–57행)과 같은 길이다. 출처는 ĥ 을 'the least number d such that d codes a sequence which satisfies' 두 조건(34–39행)으로 정하고, 최소화하는 함수가 정칙인 까닭을 'because of the beta function lemma'(48–49행)라고 적는다. 이 항목은 β 보조정리를 n = y, a_i = Rec(f, g)(x, i) 에 써서 증인을 보이고, β(ĥ(x, y), i) = Rec(f, g)(x, i) 를 i 에 대한 귀납으로 보인다. 출처는 14–15행에서 원시 재귀로 정한 함수를 'h(x, z)' 로 적고 17–18행에서는 h(x, y) 로 적는다. 출처 beta-function.tex:115–118 은 C 로 정의되는 관계가 'closed under Boolean combinations and bounded quantification' 이라 적고 not(x) := χ=(x, 0)(120행)과 유계 최소화 μx ≤ z R(x, y) := μx(R(x, y) ∨ x = z)(121행)를 예로 든다. 이 항목의 ¬R 의 특성함수 Comp_k(χ_=, χ_R, Const^k_0) 은 120행과 같은 식이고, (2)(iv)의 증명에서 '¬R(x, z) 이거나 z = y 인 가장 작은 z' 를 쓰는 것은 121행과 같은 발상이다. 출처는 짝짓기를 J(x, y) = ½[(x+y)(x+y+1)] + x(127행)로 적고, 이 항목은 (2)(v)에서 c + c = (a+b)(a+b+1) + a + a 인 가장 작은 c 로 C 안에서 얻는다. 출처의 K, L(131–132행)은 '∃y ≤ z (z = J(x, y))' 인 가장 작은 x 꼴로 (2)(v)의 cleft, cright 와 같은 꼴이다. 출처는 x < y, x | y, rem 을 C 안에서 정의하는 것을 문제(174–179행)로 두고 'You may use 0, successor, plus, times, χ=, projections, and bounded minimization and quantification' 이라 적는다. 출처는 rem 을 'returns the remainder when y is divided by x'(142–143행)로 적는다. 이 항목의 rem 은 rem(0, y) = y 로 정한 것이고, (2)(v)의 조건 'r < x 이거나 x = 0' 의 x = 0 은 그 경우를 위한 것이다. (2)(vii)은 출처 comp-representable.tex:22–28 의 'Consequently, a function is general recursive iff it can be defined from Zero, Succ, Proj, Add, Mult, χ= using composition and regular minimization' 의 한 방향을 원시 재귀 함수에 대해 진술한 것이다. (3)은 같은 문장의 두 방향을 일반 재귀 함수에 대해 진술한 것이다. 출처는 'using the Church--Turing Thesis, let's say that a function is computable iff it is general recursive'(comp-representable.tex:17–18)라 정하고, 이 항목은 그 대신 일반 재귀 함수와 재귀 함수가 같다는 정리(general-recursive-equals-recursive)를 쓴다. 출처 c.tex:34–36 의 'We will show that the converse is also true; this amounts to saying that with the other stuff in C we can carry out primitive recursion' 이 가리키는 것이 (2)(vi)과 (3)이다. 예시 '최소화로 cleft 구하기' 의 꼴은 출처의 K(z)(131행)와 같다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. (3)을 더한 부분을 word-diff 로 읽고 (1)(2)가 그대로인 것을 확인"
---

:::statement
$k$자리 함수, $\vec{x}$와 그 표기, $\operatorname{Fun}$, 기본 함수 $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$와 그 집합 $B_{\mathrm{PR}}$, 합성 $\operatorname{Comp}_n$, 원시 재귀 $\operatorname{Rec}$, 규칙의 집합 $R_{\mathrm{PR}}$, 원시 재귀 함수와 그 집합 $\operatorname{PR}$은 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, $\operatorname{Const}^n_c$, $\operatorname{add}$, $\operatorname{mult}$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다. $k$자리 관계, $R(\vec{x})$, 특성함수 $\chi_R$, 원시 재귀 관계, 유계 한정 $\forall z < y\, R(\vec{x}, z)$와 그 비슷한 꼴은 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. 최소화 $\operatorname{Mn}$, $\mu y\, [\dots]$, 정칙은 [[unbounded-minimization|최소화]]의 것이고, 재귀 함수, 일반 재귀 함수와 그 집합 $\operatorname{GR}$, 규칙의 집합 $R_{\mathrm{reg}}$는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이고, 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다. 규칙과 닫힘 $\operatorname{Clo}_R(B)$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이고, $\operatorname{cpair}$, $\operatorname{cleft}$, $\operatorname{cright}$, $\beta$는 [[godel-beta-function-lemma|괴델의 β 함수 보조정리]]의 것이며, $\operatorname{rem}$은 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (2)의 것이다. $\chi_=$는 $x = y$인 $\langle x, y \rangle$ 전체인 $2$자리 관계의 특성함수이다.

**기본 함수.** $B_{\mathrm{C}} = B_{\mathrm{PR}} \cup \{\operatorname{add}, \operatorname{mult}, \chi_=\}$로 둔다. 곧 $B_{\mathrm{C}}$의 원소는 $\operatorname{Zero}$, $\operatorname{Succ}$, 모든 $\operatorname{Proj}^k_i$와 $\operatorname{add}$, $\operatorname{mult}$, $\chi_=$이다.

**C.** $\operatorname{Fun}$ 위의 규칙의 집합 $R_{\mathrm{C}}$를 다음 두 종류의 규칙 전체로 정한다.
- (합성 규칙) $R_{\mathrm{PR}}$의 합성 규칙. 곧 $k, n \ge 0$이고 $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리 함수일 때, 규칙 $(s, h)$. 여기서 $s = \langle f, g_1, \dots, g_k \rangle$이고 $h = \operatorname{Comp}_n(f, g_1, \dots, g_k)$이다.
- (정칙 최소화 규칙) $k \ge 0$이고 $g$가 정칙인 $(k+1)$자리 함수일 때, 규칙 $(\langle g \rangle, \operatorname{Mn}(g))$. 함수는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(ii)에 의해 부분함수이고, [[unbounded-minimization|최소화]]의 (4)에 의해 $\operatorname{Mn}(g)$는 $k$자리 함수이므로 이것은 $\operatorname{Fun}$ 위의 규칙이다.

$\operatorname{C} = \operatorname{Clo}_{R_{\mathrm{C}}}(B_{\mathrm{C}})$로 쓴다. $k$자리 관계 $R$의 특성함수 $\chi_R$이 $\operatorname{C}$의 원소일 때 $R$이 **$\operatorname{C}$에 든다**고 한다.

다음이 성립한다.

1. ($\operatorname{C}$의 기본 성질)
   - (i) (닫혀 있다) $B_{\mathrm{C}} \subseteq \operatorname{C} \subseteq \operatorname{Fun}$이다. $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리 함수이고 모두 $\operatorname{C}$의 원소이면 $\operatorname{Comp}_n(f, g_1, \dots, g_k) \in \operatorname{C}$이다. $g$가 정칙인 $(k+1)$자리 함수이고 $g \in \operatorname{C}$이면 $\operatorname{Mn}(g) \in \operatorname{C}$이다.
   - (ii) (귀납 원리) $T \subseteq \operatorname{Fun}$이 다음 세 조건을 만족하면 $\operatorname{C} \subseteq T$이다.
     - (a) $B_{\mathrm{C}} \subseteq T$이다.
     - (b) $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리 함수이고 모두 $\operatorname{C} \cap T$의 원소이면 $T$는 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$를 원소로 갖는다.
     - (c) $g$가 정칙인 $(k+1)$자리 함수이고 $\operatorname{C} \cap T$의 원소이면 $\operatorname{Mn}(g) \in T$이다.
   - (iii) (재귀 함수) $\operatorname{C}$의 원소는 모두 재귀 함수이다.
   - (iv) (인자 바꾸기) $f$가 $\operatorname{C}$의 원소인 $k$자리 함수이고 $n \ge 0$이며 $a : \{1, \dots, k\} \to \{1, \dots, n\}$이 함수이면, 길이 $n$인 모든 $\langle x_1, \dots, x_n \rangle$에서 $h(x_1, \dots, x_n) = f(x_{a(1)}, \dots, x_{a(k)})$인 $n$자리 함수 $h$는 $\operatorname{C}$의 원소이다.
2. (원시 재귀 함수를 품는다) 아래에서 $R$, $S$는 관계이고 자리 수는 그 자리에 적은 것이다.
   - (i) (상수함수) 모든 $n, c \ge 0$에서 $\operatorname{Const}^n_c \in \operatorname{C}$이다.
   - (ii) (관계의 연산) $x = y$인 $\langle x, y \rangle$ 전체는 $\operatorname{C}$에 든다. $R$, $S$가 $\operatorname{C}$에 드는 $k$자리 관계이면 여집합 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}} - R$, $R \cap S$, $R \cup S$는 $\operatorname{C}$에 든다. $R$이 $\operatorname{C}$에 드는 $k$자리 관계이고 $g_1, \dots, g_k$가 $\operatorname{C}$의 원소인 $n$자리 함수이면, $R(g_1(\vec{x}), \dots, g_k(\vec{x}))$가 참인 길이 $n$인 $\vec{x}$ 전체는 $\operatorname{C}$에 드는 $n$자리 관계이고 그 특성함수는 $\operatorname{Comp}_n(\chi_R, g_1, \dots, g_k)$이다. 특히 $f$, $g$가 $\operatorname{C}$의 원소인 $n$자리 함수이면 $f(\vec{x}) = g(\vec{x})$인 $\vec{x}$ 전체는 $\operatorname{C}$에 들고, (1)(iv)처럼 인자의 순서를 바꾸거나 겹치거나 더해도 $\operatorname{C}$에 든다.
   - (iii) (증인이 있는 최소화) $R$이 $\operatorname{C}$에 드는 $(k+1)$자리 관계이고 길이 $k$인 모든 $\vec{x}$에서 $R(\vec{x}, y)$인 수 $y$가 있으면, $\vec{x}$에서의 값이 $R(\vec{x}, y)$인 가장 작은 $y$, 곧 $\mu y\, [R(\vec{x}, y)]$인 $k$자리 함수는 $\operatorname{C}$의 원소이다.
   - (iv) (유계 한정) $R$이 $\operatorname{C}$에 드는 $(k+1)$자리 관계이면 $\forall z < y\, R(\vec{x}, z)$, $\exists z < y\, R(\vec{x}, z)$, $\forall z \le y\, R(\vec{x}, z)$, $\exists z \le y\, R(\vec{x}, z)$인 $\langle \vec{x}, y \rangle$ 전체는 $\operatorname{C}$에 드는 $(k+1)$자리 관계이다.
   - (v) (짝짓기, 나머지, β) $x \le y$인 $\langle x, y \rangle$ 전체와 $x < y$인 $\langle x, y \rangle$ 전체는 $\operatorname{C}$에 들고, $\operatorname{cpair}$, $\operatorname{cleft}$, $\operatorname{cright}$, $\operatorname{rem}$, $\beta$는 $\operatorname{C}$의 원소이다. 더 자세히, 모든 $x$, $y$, $a$, $b$, $d$, $i \in \mathbb{Z}_{\ge 0}$에서 다음이 성립한다.
     - $x \le y$인 것은 정확히 $\exists z \le y\, (x + z = y)$일 때이다.
     - $\operatorname{cpair}(a, b)$는 $c + c = (a + b)(a + b + 1) + a + a$인 가장 작은 수 $c$이다.
     - $\operatorname{cleft}(d)$는 $\exists b \le d\, (\operatorname{cpair}(a, b) = d)$인 가장 작은 수 $a$이고, $\operatorname{cright}(d)$는 $\exists a \le d\, (\operatorname{cpair}(a, b) = d)$인 가장 작은 수 $b$이다.
     - $\operatorname{rem}(x, y)$는 $\exists q \le y\, (q \cdot x + r = y)$이고 $r < x$이거나 $x = 0$인 가장 작은 수 $r$이다.
     - $\beta(d, i) = \operatorname{rem}(1 + (i + 1) \cdot \operatorname{cright}(d), \operatorname{cleft}(d))$이다.
   - (vi) (원시 재귀를 흉내 내기) $f$가 $k$자리, $g$가 $(k+2)$자리 함수이고 둘 다 $\operatorname{C}$의 원소이면 $\operatorname{Rec}(f, g) \in \operatorname{C}$이다. 더 자세히, $\beta(d, 0) = f(\vec{x})$이고 $i < y$인 모든 $i$에서
     $$
     \begin{aligned}
     &\beta(d, i + 1) \\
     &\quad = g(\vec{x}, i, \beta(d, i))
     \end{aligned}
     $$
     인 $\langle \vec{x}, y, d \rangle$ 전체인 $(k+2)$자리 관계를 $D_{f, g}$로 쓰면, 길이 $k + 1$인 모든 $\langle \vec{x}, y \rangle$에서 $D_{f, g}(\vec{x}, y, d)$인 수 $d$가 있다. $\langle \vec{x}, y \rangle$에서의 값이 그런 가장 작은 $d$인 $(k+1)$자리 함수 $\hat{h}$는 $\operatorname{C}$의 원소이고
     $$
     \begin{aligned}
     &\operatorname{Rec}(f, g) \\
     &= \operatorname{Comp}_{k+1}(\beta, \hat{h}, \operatorname{Proj}^{k+1}_{k+1})
     \end{aligned}
     $$
     이다. 곧 $\operatorname{Rec}(f, g)(\vec{x}, y) = \beta(\hat{h}(\vec{x}, y), y)$이다.
   - (vii) (원시 재귀 함수) $\operatorname{PR} \subseteq \operatorname{C}$이다. 그래서 원시 재귀 관계는 모두 $\operatorname{C}$에 든다.
3. (재귀 함수 전체) $\operatorname{GR} \subseteq \operatorname{C}$이고, $\operatorname{C}$는 재귀 함수 전체의 집합과 같다. 그래서 관계가 $\operatorname{C}$에 드는 것은 정확히 재귀 관계일 때이다.
:::

:::english
Let $B_{\mathrm{C}}$ consist of $\operatorname{Zero}$, $\operatorname{Succ}$, all projections, addition, multiplication and the characteristic function $\chi_=$ of equality. The class $\operatorname{C}$ is the closure of $B_{\mathrm{C}}$ under composition and under minimization $\operatorname{Mn}(g)$ of regular functions $g$; a relation is in $\operatorname{C}$ if its characteristic function is.

(1) $\operatorname{C}$ is closed under these operations, satisfies the corresponding induction principle, consists of recursive functions, and is closed under permuting, identifying and adding arguments.

(2) Without primitive recursion, $\operatorname{C}$ still contains all constant functions; relations in $\operatorname{C}$ are closed under Boolean operations, substitution of functions in $\operatorname{C}$, and bounded quantifiers; the least witness of a relation in $\operatorname{C}$ that always has a witness is a function in $\operatorname{C}$; $\le$, $<$, $\operatorname{cpair}$, $\operatorname{cleft}$, $\operatorname{cright}$, $\operatorname{rem}$ and $\beta$ are in $\operatorname{C}$. If $f, g \in \operatorname{C}$, then $\operatorname{Rec}(f, g)(\vec{x}, y) = \beta(\hat{h}(\vec{x}, y), y)$, where $\hat{h}(\vec{x}, y)$ is the least $d$ with $\beta(d, 0) = f(\vec{x})$ and $\beta(d, i+1) = g(\vec{x}, i, \beta(d, i))$ for all $i < y$; hence $\operatorname{Rec}(f, g) \in \operatorname{C}$ and every primitive recursive function is in $\operatorname{C}$.

(3) Every general recursive function is in $\operatorname{C}$, so $\operatorname{C}$ is exactly the set of recursive functions, and the relations in $\operatorname{C}$ are exactly the recursive relations.
:::

## 직관

원시 재귀 함수는 합성과 원시 재귀로 만들고, 재귀 함수는 여기에 최소화를 더해 만듭니다. $\operatorname{C}$는 거꾸로 원시 재귀를 빼고 합성과 정칙 최소화만 남긴 대신, 기본 함수에 덧셈, 곱셈, 같음의 특성함수를 더한 것입니다. 원시 재귀 없이는 영함수, 다음 수 함수, 사영에서 덧셈조차 만들 수 없기 때문입니다.

이렇게 좁힌 까닭은 뒤에 로빈슨 산술 $\mathsf{Q}$가 함수를 표현한다는 것을 보일 때 드러납니다. 덧셈, 곱셈, 같음은 산술의 언어에 기호가 있어 바로 표현되고, 합성과 최소화도 논리식으로 옮기기 쉽습니다. 원시 재귀는 "$y$번 되풀이한다"는 것이라 논리식 하나로 바로 옮기기 어렵습니다.

그 대신 원시 재귀는 (2)(vi)처럼 흉내 낼 수 있습니다. $h = \operatorname{Rec}(f, g)$의 값 $h(\vec{x}, 0), \dots, h(\vec{x}, y)$를 β 함수로 한 수 $d$에 담고, "$d$가 이 열을 담는다"는 조건은 $f$, $g$, $\beta$와 유계 한정 $\forall i < y$로만 적힙니다. 그런 $d$가 있다는 것은 β 함수 보조정리가 보장하므로 최소화는 정칙이고, 가장 작은 $d$에서 $y$번째 항을 꺼내면 $h(\vec{x}, y)$입니다.

일반 재귀 함수는 원시 재귀 함수의 규칙에 정칙 최소화를 더해 만듭니다. 원시 재귀를 (2)(vi)로 흉내 낼 수 있으므로 일반 재귀 함수는 모두 $\operatorname{C}$에 들고, 4단원에서 일반 재귀 함수가 곧 재귀 함수라는 것을 보였으므로 (3)처럼 $\operatorname{C}$는 재귀 함수 전체와 같습니다. 중간 단계에서 정의되지 않는 값이 생기는 최소화를 쓰는 재귀 함수도, 다시 만들면 전역인 함수만 거쳐 얻을 수 있다는 뜻입니다.

## 증명

:::idea
(1)은 닫힘의 성질을 옮긴 것이다. (2)는 차례로 쌓는다. 관계의 연산은 $\chi_=$와 곱셈으로, 증인이 있는 최소화는 "$R$이 아니면 $1$, $R$이면 $0$"인 정칙 함수의 최소화로, 유계 $\forall z < y$는 "$\neg R(\vec{x}, z)$이거나 $z = y$"인 가장 작은 $z$가 $y$인지로 판정한다. 짝짓기와 나머지는 조건을 만족하는 수가 하나뿐임을 보이고 최소화로 얻는다. 원시 재귀는 β 함수 보조정리로 증인이 있음을 보인 뒤 $i \le y$에 대한 귀납으로 꺼낸 값을 확인한다. (3)은 일반 재귀 함수에 대한 귀납 원리로 $\operatorname{GR} \subseteq \operatorname{C}$를 보이고, 일반 재귀 함수와 재귀 함수가 같다는 것을 쓴다.
:::

:::proof
**(1)** (i)과 (ii)는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (1), (2), (4)를 $X = \operatorname{Fun}$, $R = R_{\mathrm{C}}$, $B = B_{\mathrm{C}}$에 쓴 것이다. (ii)의 (b), (c)는 그 (4)의 (b)를 합성 규칙과 정칙 최소화 규칙에 대해 적은 것이다.

(iii) $T$를 재귀 함수 전체로 둔다. [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(ii)에 의해 전역인 부분함수는 함수이므로 $T \subseteq \operatorname{Fun}$이다. (ii)의 세 조건을 확인한다.
- (a) $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$는 원시 재귀 함수이고, $\operatorname{add}$, $\operatorname{mult}$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (2)에 의해, $\chi_=$는 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)에 의해 원시 재귀 함수이다. [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 이것들은 재귀 함수이다.
- (b) 재귀 함수의 합성은 부분 재귀 함수와 재귀 함수의 (5)에 의해 재귀 함수이다. 거기의 $\operatorname{Comp}_n$은 부분함수의 합성이고, 인자가 모두 전역이므로 여러 변수 부분함수의 합성과 원시 재귀의 (4)에 의해 함수의 합성 $\operatorname{Comp}_n$과 같다.
- (c) $g$가 정칙이고 재귀 함수이면 $g$는 부분 재귀 함수이므로 부분 재귀 함수와 재귀 함수의 (1)에 의해 $\operatorname{Mn}(g)$는 부분 재귀 함수이고, [[unbounded-minimization|최소화]]의 (4)에 의해 전역이다. 곧 재귀 함수이다.

(ii)에 의해 $\operatorname{C} \subseteq T$이다.

(iv) $k = 0$이면 $h = \operatorname{Comp}_n(f)$이다. $k \ge 1$이면 $a$가 있으므로 $\{1, \dots, n\}$은 공집합이 아니고 $n \ge 1$이다. 사영 $\operatorname{Proj}^n_{a(1)}, \dots, \operatorname{Proj}^n_{a(k)}$은 $B_{\mathrm{C}}$의 원소이고, $\operatorname{Comp}_n(f, \operatorname{Proj}^n_{a(1)}, \dots, \operatorname{Proj}^n_{a(k)})$의 값은 $f(x_{a(1)}, \dots, x_{a(k)})$이므로 [[primitive-recursive-function|원시 재귀 함수]]의 (1)에 의해 이것이 $h$이다. 어느 경우든 (i)에 의해 $h \in \operatorname{C}$이다.

**(2)(i)** [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)을 쓴다. $\operatorname{Const}^0_0 = \operatorname{Zero} \in \operatorname{C}$이고, $\operatorname{Const}^0_c \in \operatorname{C}$이면 $\operatorname{Const}^0_{c+1} = \operatorname{Comp}_0(\operatorname{Succ}, \operatorname{Const}^0_c) \in \operatorname{C}$이므로 [[mathematical-induction|수학적 귀납법]]으로 모든 $c$에서 $\operatorname{Const}^0_c \in \operatorname{C}$이다. 그러면 $\operatorname{Const}^n_c = \operatorname{Comp}_n(\operatorname{Const}^0_c) \in \operatorname{C}$이다.

**(ii)** 같음의 특성함수는 $\chi_= \in B_{\mathrm{C}}$이다. 아래에서 두 함수가 같다는 것은 늘 원시 재귀 함수의 (1)로, 값이 모두 같음을 보여 확인한다.

여집합: $\operatorname{Comp}_k(\chi_=, \chi_R, \operatorname{Const}^k_0)$의 $\vec{x}$에서의 값 $\chi_=(\chi_R(\vec{x}), 0)$은 $\chi_R(\vec{x}) = 0$, 곧 $R(\vec{x})$가 아닐 때 $1$이고 그 밖에는 $0$이다. 그래서 이것은 여집합의 특성함수이고 (1)(i)과 (i)에 의해 $\operatorname{C}$의 원소이다.

교집합: $\operatorname{Comp}_k(\operatorname{mult}, \chi_R, \chi_S)$의 값 $\chi_R(\vec{x}) \cdot \chi_S(\vec{x})$는 두 값이 모두 $1$일 때 $1$이고 그 밖에는 $0$이므로 $R \cap S$의 특성함수이다.

합집합: $A = (\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$로 두면 $R \cup S = A - ((A - R) \cap (A - S))$이므로 앞의 둘에서 나온다.

함수의 대입: $\operatorname{Comp}_n(\chi_R, g_1, \dots, g_k)$의 값 $\chi_R(g_1(\vec{x}), \dots, g_k(\vec{x}))$는 $R(g_1(\vec{x}), \dots, g_k(\vec{x}))$일 때 $1$이고 그 밖에는 $0$이다. $f(\vec{x}) = g(\vec{x})$인 $\vec{x}$ 전체는 같음의 관계에 $f$, $g$를 대입한 것이다. 인자 바꾸기는 $g_i = \operatorname{Proj}^n_{a(i)}$로 둔 대입이다.

**(iii)** $g = \operatorname{Comp}_{k+1}(\chi_=, \chi_R, \operatorname{Const}^{k+1}_0)$로 두면 (ii)의 여집합에서처럼 $g(\vec{x}, y) = 0$인 것은 정확히 $R(\vec{x}, y)$일 때이다. $g$는 함수이므로 전역이고, 가정에 의해 모든 $\vec{x}$에서 $g(\vec{x}, y) = 0$인 $y$가 있으므로 정칙이다. (1)(i)에 의해 $\operatorname{Mn}(g) \in \operatorname{C}$이고, [[unbounded-minimization|최소화]]의 (2)에 의해 그 $\vec{x}$에서의 값은 $g(\vec{x}, y) = 0$인, 곧 $R(\vec{x}, y)$인 가장 작은 $y$이다. 최소화의 (3)에 의해 이것은 $\mu y\, [R(\vec{x}, y)]$이다.

**(iv)** $\langle \vec{x}, y, z \rangle$에서 "$R(\vec{x}, z)$가 아니거나 $z = y$"인 $(k+2)$자리 관계를 $S$로 둔다. $R(\vec{x}, z)$인 $\langle \vec{x}, y, z \rangle$ 전체는 $R$의 인자를 바꾼 것이고 $z = y$인 $\langle \vec{x}, y, z \rangle$ 전체는 같음에 사영을 대입한 것이므로, (ii)에 의해 $S$는 $\operatorname{C}$에 든다. 모든 $\langle \vec{x}, y \rangle$에서 $z = y$가 $S(\vec{x}, y, z)$를 만족하므로 (iii)에 의해, $\langle \vec{x}, y \rangle$에서의 값이 $S(\vec{x}, y, z)$인 가장 작은 $z$인 $(k+1)$자리 함수 $b$는 $\operatorname{C}$의 원소이고 $b(\vec{x}, y) \le y$이다.

$\forall z < y\, R(\vec{x}, z)$인 것은 정확히 $b(\vec{x}, y) = y$일 때이다. 실제로 $z < y$인 모든 $z$에서 $R(\vec{x}, z)$이면 그런 $z$에서 $S(\vec{x}, y, z)$가 거짓이므로 가장 작은 것은 $y$이다. 거꾸로 $b(\vec{x}, y) = y$이면 $z < y$에서 $S(\vec{x}, y, z)$가 거짓이고, $z \ne y$이므로 $R(\vec{x}, z)$이다. 그래서 $\forall z < y\, R(\vec{x}, z)$인 $\langle \vec{x}, y \rangle$ 전체는 $b(\vec{x}, y) = \operatorname{Proj}^{k+1}_{k+1}(\vec{x}, y)$인 것 전체이고 (ii)에 의해 $\operatorname{C}$에 든다.

$\exists z < y\, R(\vec{x}, z)$인 것은 정확히 $\forall z < y\, (R(\vec{x}, z)$가 아니다$)$가 거짓일 때이므로, 여집합에 앞의 것을 쓰고 다시 여집합을 취하면 된다. $\forall z \le y\, R(\vec{x}, z)$는 $\forall z < y + 1\, R(\vec{x}, z)$와 같은 뜻이므로, 앞의 관계에 $\operatorname{Proj}^{k+1}_1, \dots, \operatorname{Proj}^{k+1}_k$와 $\operatorname{Comp}_{k+1}(\operatorname{Succ}, \operatorname{Proj}^{k+1}_{k+1})$을 대입한 것이다. $\exists z \le y$도 같다.

**(v)** 작거나 같음: $x + z = y$인 $\langle x, y, z \rangle$ 전체는 같음에 $\operatorname{Comp}_3(\operatorname{add}, \operatorname{Proj}^3_1, \operatorname{Proj}^3_3)$과 $\operatorname{Proj}^3_2$를 대입한 것이므로 $\operatorname{C}$에 든다. (iv)에 의해 $\exists z \le w\, (x + z = y)$인 $\langle x, y, w \rangle$ 전체가 $\operatorname{C}$에 들고, 인자를 바꿔 $w$ 자리에 $y$를 넣으면 $\exists z \le y\, (x + z = y)$인 $\langle x, y \rangle$ 전체가 $\operatorname{C}$에 든다. $x \le y$이면 $z = y - x$가 $0 \le z \le y$이고 $x + z = y$이다. 거꾸로 $x + z = y$이고 $z \ge 0$이면 $x \le y$이다. 그래서 이 관계는 $x \le y$이다. $x < y$인 것은 정확히 $x \le y$이고 $x = y$가 아닐 때이므로 (ii)에서 나온다.

$\operatorname{cpair}$: $c + c = (a + b)(a + b + 1) + a + a$인 $\langle a, b, c \rangle$ 전체는 같음의 양쪽에 $\operatorname{add}$, $\operatorname{mult}$, $\operatorname{Succ}$, 사영을 합성한 함수를 대입한 것이므로 $\operatorname{C}$에 든다. [[godel-beta-function-lemma|괴델의 β 함수 보조정리]]의 (1)의 마지막 문장에 의해 이 조건을 만족하는 $c$는 $\operatorname{cpair}(a, b)$ 하나뿐이므로, (iii)에 의해 그 가장 작은 $c$를 값으로 갖는 함수 $\operatorname{cpair}$는 $\operatorname{C}$의 원소이다.

$\operatorname{cleft}$, $\operatorname{cright}$: $\operatorname{cpair}(a, b) = d$인 $\langle d, a, b \rangle$ 전체는 (ii)에 의해 $\operatorname{C}$에 들고, (iv)와 인자 바꾸기로 $\exists b \le d\, (\operatorname{cpair}(a, b) = d)$인 $\langle d, a \rangle$ 전체가 $\operatorname{C}$에 든다. β 함수 보조정리의 (1), (2)에 의해 $a = \operatorname{cleft}(d)$는 $b = \operatorname{cright}(d) \le d$와 함께 이 조건을 만족한다. 거꾸로 $\operatorname{cpair}(a, b) = d$이면 (1)에 의해 $a = \operatorname{cleft}(\operatorname{cpair}(a, b)) = \operatorname{cleft}(d)$이다. 그래서 조건을 만족하는 $a$는 $\operatorname{cleft}(d)$ 하나뿐이고 (iii)에 의해 $\operatorname{cleft} \in \operatorname{C}$이다. $\operatorname{cright}$도 $a$와 $b$의 구실을 바꿔 같다.

$\operatorname{rem}$: $q \cdot x + r = y$인 $\langle x, y, r, q \rangle$ 전체는 $\operatorname{C}$에 들고, (iv)와 인자 바꾸기로 $\exists q \le y\, (q \cdot x + r = y)$인 $\langle x, y, r \rangle$ 전체가 $\operatorname{C}$에 든다. $r < x$인 것 전체와 $x = 0$인 것 전체(같음에 $\operatorname{Proj}^3_1$과 $\operatorname{Const}^3_0$을 대입한 것)도 $\operatorname{C}$에 들므로, (ii)에 의해 조건 "$\exists q \le y\, (q \cdot x + r = y)$이고, $r < x$이거나 $x = 0$"인 $\langle x, y, r \rangle$ 전체를 $M$으로 두면 $M$은 $\operatorname{C}$에 든다. 이 조건을 만족하는 $r$은 $\operatorname{rem}(x, y)$ 하나뿐이다.
- $x \ge 1$이면 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (2)(i), (ii)에 의해 $q = \operatorname{quo}(x, y) \le y$와 $r = \operatorname{rem}(x, y) < x$가 $q \cdot x + r = y$를 만족한다. 거꾸로 $M(x, y, r)$이면 $x \ne 0$이므로 $0 \le r < x$이고 $y = qx + r$이므로, [[division-theorem|나눗셈 정리]]의 유일성에 의해 $r$은 $y$를 $x$로 나눈 나머지 $\operatorname{rem}(x, y)$이다.
- $x = 0$이면 조건은 "$\exists q \le y\, (r = y)$"이고, $q = 0$이 있으므로 이것은 정확히 $r = y = \operatorname{rem}(0, y)$일 때이다.

모든 $\langle x, y \rangle$에서 그런 $r$이 있으므로 (iii)에 의해 $\operatorname{rem} \in \operatorname{C}$이다.

$\beta$: $1 + (i + 1) \cdot \operatorname{cright}(d) = \operatorname{Succ}(\operatorname{mult}(\operatorname{Succ}(i), \operatorname{cright}(d)))$이므로
$$
\begin{aligned}
\beta = \operatorname{Comp}_2\bigl(&\operatorname{rem}, \\
&\operatorname{Comp}_2(\operatorname{Succ}, u), \\
&\operatorname{Comp}_2(\operatorname{cleft}, \operatorname{Proj}^2_1)\bigr)
\end{aligned}
$$
이다. 여기서
$$
\begin{aligned}
u = \operatorname{Comp}_2\bigl(&\operatorname{mult}, \\
&\operatorname{Comp}_2(\operatorname{Succ}, \operatorname{Proj}^2_2), \\
&\operatorname{Comp}_2(\operatorname{cright}, \operatorname{Proj}^2_1)\bigr)
\end{aligned}
$$
이다. 그래서 $\beta \in \operatorname{C}$이다.

**(vi)** $h = \operatorname{Rec}(f, g)$로 둔다(원시 재귀 함수의 (3)에 의해 이것은 $(k+1)$자리 함수이다).

$D_{f, g}$는 $\operatorname{C}$에 든다. $\beta(d, 0) = f(\vec{x})$인 $\langle \vec{x}, y, d \rangle$ 전체는 같음에 $\operatorname{Comp}_{k+2}(\beta, \operatorname{Proj}^{k+2}_{k+2}, \operatorname{Const}^{k+2}_0)$과 $\operatorname{Comp}_{k+2}(f, \operatorname{Proj}^{k+2}_1, \dots, \operatorname{Proj}^{k+2}_k)$를 대입한 것이다. $\beta(d, i + 1) = g(\vec{x}, i, \beta(d, i))$인 $\langle \vec{x}, d, i \rangle$ 전체도 같음에 $\operatorname{C}$의 함수를 대입한 것이므로 $\operatorname{C}$에 들고, (iv)에 의해 $\forall i < y$를 붙인 $\langle \vec{x}, d, y \rangle$ 전체가 $\operatorname{C}$에 든다. 인자의 순서를 $\langle \vec{x}, y, d \rangle$로 바꾸고 둘의 교집합을 취하면 $D_{f, g}$이다.

증인이 있다. $\langle \vec{x}, y \rangle$이 주어졌다고 하고 $0 \le i \le y$에서 $a_i = h(\vec{x}, i)$로 두자. β 함수 보조정리의 (3)을 $n = y$에 쓰면 $i \le y$인 모든 $i$에서 $\beta(d, i) = a_i$인 $d$가 있다. 그러면 $\beta(d, 0) = h(\vec{x}, 0) = f(\vec{x})$이고, $i < y$이면
$$
\begin{aligned}
\beta(d, i + 1) &= h(\vec{x}, i + 1) \\
&= g(\vec{x}, i, h(\vec{x}, i)) \\
&= g(\vec{x}, i, \beta(d, i))
\end{aligned}
$$
이므로 $D_{f, g}(\vec{x}, y, d)$이다.

그래서 (iii)에 의해 $\hat{h} \in \operatorname{C}$이고, (1)(i)에 의해 $h' = \operatorname{Comp}_{k+1}(\beta, \hat{h}, \operatorname{Proj}^{k+1}_{k+1}) \in \operatorname{C}$이다. $h' = h$임을 보인다. $\langle \vec{x}, y \rangle$을 고정하고 $d = \hat{h}(\vec{x}, y)$로 두면 $D_{f, g}(\vec{x}, y, d)$이다. $i \le y$인 $i$에 대한 귀납으로 $\beta(d, i) = h(\vec{x}, i)$를 보인다. $i = 0$이면 $\beta(d, 0) = f(\vec{x}) = h(\vec{x}, 0)$이다. $i + 1 \le y$이고 $\beta(d, i) = h(\vec{x}, i)$이면 $i < y$이므로 $\beta(d, i + 1) = g(\vec{x}, i, \beta(d, i)) = g(\vec{x}, i, h(\vec{x}, i)) = h(\vec{x}, i + 1)$이다. 특히 $h'(\vec{x}, y) = \beta(d, y) = h(\vec{x}, y)$이고, 원시 재귀 함수의 (1)에 의해 $h' = h$이다.

**(vii)** 원시 재귀 함수의 (5)를 $T = \operatorname{C}$에 쓴다. (a) $B_{\mathrm{PR}} \subseteq B_{\mathrm{C}} \subseteq \operatorname{C}$이다. (b)는 (1)(i)이고, (c)는 (vi)이다. 그래서 $\operatorname{PR} \subseteq \operatorname{C}$이다. 원시 재귀 관계 $R$은 $\chi_R \in \operatorname{PR} \subseteq \operatorname{C}$이므로 $\operatorname{C}$에 든다.

**(3)** 부분 재귀 함수와 재귀 함수의 정의에 의해 $\operatorname{GR}$은 $\operatorname{PFun}$ 위의 규칙의 집합 $R_{\mathrm{PR}} \cup R_{\mathrm{reg}}$에 대한 $B_{\mathrm{PR}}$의 닫힘이다. (1)(i)에 의해 $\operatorname{C} \subseteq \operatorname{Fun}$이고 여러 변수 부분함수의 합성과 원시 재귀의 (1)(ii)에 의해 $\operatorname{Fun} \subseteq \operatorname{PFun}$이므로, 규칙에 대해 닫힌 가장 작은 부분집합의 (4)를 $X = \operatorname{PFun}$, $R = R_{\mathrm{PR}} \cup R_{\mathrm{reg}}$, $B = B_{\mathrm{PR}}$, $T = \operatorname{C}$에 쓴다.
- (a) $B_{\mathrm{PR}} \subseteq B_{\mathrm{C}} \subseteq \operatorname{C}$이다.
- (b) $(s, y) \in R$이고 $s$에 나오는 원소가 모두 $\operatorname{GR} \cap \operatorname{C}$에 든다고 하자. 합성 규칙이면 $s = \langle f, g_1, \dots, g_k \rangle$의 원소는 그 규칙의 자리 수인 함수이고 $\operatorname{C}$의 원소이므로 (1)(i)에 의해 $y = \operatorname{Comp}_n(f, g_1, \dots, g_k) \in \operatorname{C}$이다. 재귀 규칙이면 $s = \langle f, g \rangle$이고 $f$, $g \in \operatorname{C}$이므로 (2)(vi)에 의해 $y = \operatorname{Rec}(f, g) \in \operatorname{C}$이다. $R_{\mathrm{reg}}$의 규칙이면 $s = \langle g \rangle$이고 $g$는 정칙인 함수이며 $\operatorname{C}$의 원소이므로 (1)(i)에 의해 $y = \operatorname{Mn}(g) \in \operatorname{C}$이다.

그래서 $\operatorname{GR} \subseteq \operatorname{C}$이다. [[general-recursive-equals-recursive|일반 재귀 함수와 재귀 함수는 같다]]의 (1)에 의해 재귀 함수 전체의 집합은 $\operatorname{GR}$이므로 재귀 함수는 모두 $\operatorname{C}$에 들고, (1)(iii)과 합치면 $\operatorname{C}$는 재귀 함수 전체의 집합과 같다. 관계 $R$이 $\operatorname{C}$에 드는 것은 정의에 의해 $\chi_R \in \operatorname{C}$일 때, 곧 $\chi_R$이 재귀 함수일 때이고, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 정의에 의해 이것은 $R$이 재귀 관계라는 것이다.
:::

## 예시와 반례

:::example[계승의 처음 세 값을 담는 가장 작은 d]
[[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (7)의 계승 $\operatorname{fac} = \operatorname{Rec}(\operatorname{Const}^0_1, g)$는 $k = 0$이고 $g(y, z) = z \cdot (y + 1)$인 경우입니다. $D_{\operatorname{Const}^0_1, g}(y, d)$는 "$\beta(d, 0) = 1$이고 $i < y$인 모든 $i$에서 $\beta(d, i + 1) = \beta(d, i) \cdot (i + 1)$"입니다.

$y = 2$이면 $\beta(d, 0) = 1$, $\beta(d, 1) = 1$, $\beta(d, 2) = 2$인 가장 작은 $d$를 찾습니다. 차례로 확인하면 $\hat{h}(2) = 187$입니다. $187 = \operatorname{cpair}(16, 2)$이므로($\frac{18 \cdot 19}{2} + 16 = 187$)
$$
\begin{aligned}
\beta(187, 0) &= \operatorname{rem}(3, 16) = 1, \\
\beta(187, 1) &= \operatorname{rem}(5, 16) = 1, \\
\beta(187, 2) &= \operatorname{rem}(7, 16) = 2
\end{aligned}
$$
이고 $\operatorname{fac}(2) = \beta(\hat{h}(2), 2) = 2$입니다. $y = 0$과 $y = 1$에서는 $\hat{h}(0) = \hat{h}(1) = 4 = \operatorname{cpair}(1, 1)$이고, $\beta(4, 0) = \operatorname{rem}(2, 1) = 1$, $\beta(4, 1) = \operatorname{rem}(3, 1) = 1$입니다. $d = 0, 1, 2, 3$은 차례로 $\operatorname{cpair}(0, 0)$, $\operatorname{cpair}(0, 1)$, $\operatorname{cpair}(1, 0)$, $\operatorname{cpair}(0, 2)$이므로 $\beta(d, 0)$은 차례로 $\operatorname{rem}(1, 0)$, $\operatorname{rem}(2, 0)$, $\operatorname{rem}(1, 1)$, $\operatorname{rem}(3, 0)$이고 모두 $0$입니다.
:::

:::example[최소화로 cleft 구하기]
$d = 7$에서 $\exists b \le 7\, (\operatorname{cpair}(a, b) = 7)$인 가장 작은 $a$를 찾습니다. $\operatorname{cpair}(0, b) = \frac{b(b + 1)}{2}$는 $0, 1, 3, 6, 10, \dots$이어서 $7$이 되지 않고, $\operatorname{cpair}(1, 2) = \frac{3 \cdot 4}{2} + 1 = 7$입니다. 그래서 $\operatorname{cleft}(7) = 1$이고, 같은 계산으로 $\operatorname{cright}(7) = 2$입니다. 같은 방법으로 $\operatorname{cleft}(12) = 2$, $\operatorname{cright}(12) = 2$, $\operatorname{cleft}(13) = 3$, $\operatorname{cright}(13) = 1$입니다.
:::

:::counterexample[정칙이 아닌 함수의 최소화는 전역이 아닐 수 있다]
$g(x, y)$를 $x = y + y$이면 $0$, 아니면 $1$인 $2$자리 함수로 둡니다. $g = \operatorname{Comp}_2(\chi_=, \chi', \operatorname{Const}^2_0)$이고, 여기서 $\chi'(x, y) = \chi_=(x, y + y)$이므로 (2)(ii)에 의해 $g \in \operatorname{C}$입니다. $g$는 함수이지만 $x = 1$이면 $1 = y + y$인 수 $y$가 없으므로 정칙이 아닙니다. [[unbounded-minimization|최소화]]의 (2)에 의해 $\operatorname{Mn}(g)$는 $x$가 짝수일 때만 정의되고 그 값은 $x = y + y$인 $y$입니다. 이것은 $1$에서 정의되지 않으므로 함수가 아니고, 정칙 최소화 규칙은 이런 $g$에는 쓰이지 않습니다.
:::

## 확인 질문

:::check[(2)(v)에서 $\operatorname{rem}$을 얻는 조건에 "$x = 0$이거나"를 넣는 까닭은?]
$x = 0$이면 $r < 0$인 수 $r$이 없어서, "$r < x$"만으로는 $\langle 0, y \rangle$에서 조건을 만족하는 $r$이 없습니다. 그러면 (2)(iii)을 쓸 수 없습니다. "$x = 0$이거나"를 넣으면 $x = 0$에서 조건이 $r = y$가 되고, 이것이 $\operatorname{rem}(0, y) = y$와 맞습니다.
:::

:::check[(2)(vi)의 $\hat{h}$에서 $\hat{h}(\vec{x}, y) \le \hat{h}(\vec{x}, y + 1)$인 까닭은?]
$D_{f, g}(\vec{x}, y + 1, d)$이면 $i < y + 1$인 모든 $i$에서 조건이 성립하므로 $i < y$에서도 성립하고, $D_{f, g}(\vec{x}, y, d)$입니다. 그래서 $\hat{h}(\vec{x}, y + 1)$은 $y$에서의 조건을 만족하는 수이고, 그 가장 작은 것 $\hat{h}(\vec{x}, y)$는 이보다 크지 않습니다. 계승의 예에서 $4, 4, 187$로 늘어나는 것이 이것입니다.
:::
