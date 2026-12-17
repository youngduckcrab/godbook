---
title: 부분 재귀 함수의 표기
title_en: Notations for Partial Recursive Functions
aliases: [표기, 원시 재귀 표기, 표기가 나타내는 함수, notation for partial recursive functions, primitive recursive notation]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 부분 재귀 함수를 만드는 과정을 수 하나로 적는다. 기본 함수에는 수 code(0, 0), code(1, 1), code(2, k, i)를, 합성·원시 재귀·최소화에는 꼬리표 3, 4, 5 와 자리 수, 재료의 표기를 담은 부호를 주어 표기 전체의 집합을 닫힘으로 정의하고, 표기마다 그것이 나타내는 부분함수를 정한다. 표기가 나타내는 부분함수는 정확히 부분 재귀 함수이고, 최소화를 쓰지 않는 표기가 나타내는 함수는 정확히 원시 재귀 함수이며, 표기인지와 원시 재귀 표기인지는 원시 재귀 관계로 판정된다.
requires: [code-of-finite-sequence, closure-under-operations, partial-recursive-function, partial-functions-of-several-variables, unbounded-minimization, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, course-of-values-recursion, string-of-symbols]
sources:
  - ref: open-logic-project-text
    loc: "Primitive Recursive Notations 절, content/computability/recursive-functions/notation-pr-functions.tex:12–49"
    checked: original
    note: "출처는 원시 재귀 함수마다 기호열 꼴의 표기를 준다. 기본 함수에는 기호 Zero, Succ, Proj^n_i 를 쓰고, 합성으로 만든 함수에는 Comp_{k,n}[F, G_0, …, G_{k−1}], 원시 재귀로 만든 함수에는 Rec_k[F, G] 를 쓴다(12–28행). 덧셈의 표기로 Rec_1[Proj^1_0, Comp_{1,3}[Succ, Proj^3_2]] 를 들고(30–43행), 곱셈의 표기를 문제로 남긴다(47–49행). 출처의 첨자는 0 부터이고 이 사이트는 1 부터이므로, 이 항목의 예시 '덧셈의 표기'의 Proj^1_1, Proj^3_3 이 출처의 Proj^1_0, Proj^3_2 에 해당한다. 출처의 표기는 원시 재귀 함수의 표기로서 기본 함수의 기호와 Comp, Rec 만 쓴다(12–28행)."
  - ref: open-logic-project-text
    loc: "Non-Primitive Recursive Functions 절, content/computability/recursive-functions/non-pr-functions.tex:45–73"
    checked: original
    note: "출처는 표기 F 에 수 #(F) 를 재귀적으로 준다: #(0) = ⟨0⟩, #(S) = ⟨1⟩, #(Proj^n_i) = ⟨2, n, i⟩, #(Comp_{k,l}[H, G_0, …, G_{k−1}]) = ⟨3, k, l, #(H), #(G_0), …, #(G_{k−1})⟩, #(Rec_l[G, H]) = ⟨4, l, #(G), #(H)⟩(49–57행, ⟨…⟩ 는 출처의 유한열 부호). 이 항목의 꼬리표 0–4 는 출처의 것과 같다. 이 항목은 두 번째 성분에 늘 표기의 자리 수를 두고(Zero 는 code(0, 0), 원시 재귀는 code(4, k + 1, f, g)), 합성에서는 안쪽 표기들을 부호 하나로 묶으며, 최소화의 꼬리표 5 를 더한다. 출처는 표기가 아닌 수에 상수함수 0 을 주어 1자리 원시 재귀 함수를 늘어놓고(60–65행), 상수함수 0 처럼 표기가 둘 이상인 함수가 있다고 적는다(67–73행). 이 항목의 예시 '같은 함수의 두 표기'와 같은 관찰이다."
  - ref: mathlib4-computability
    loc: "Mathlib/Computability/PartrecCode.lean, Nat.Partrec.Code(74–82), encodeCode(115–124), ofNatCode(128–146), exists_code(530)"
    checked: original
    note: "mathlib 은 1변수 부분 재귀 함수의 코드를 귀납형 Code(구성자 zero, succ, left, right, pair, comp, prec, rfind′)로 정의하고(74–82행), 수로의 부호 encodeCode 를 주며(115–124행) 그 역 ofNatCode 를 정의한다(128–146행). exists_code 는 1변수 부분함수가 부분 재귀 함수인 것과 그것을 평가로 갖는 코드가 있는 것이 같다는 정리이다(530행). 이 항목의 (4)는 여러 변수 부분함수에 대해 같은 사실을 이 사이트의 표기로 진술한 것이다."
  - ref: carneiro-formalizing-computability
    loc: "5.1 Codes for functions, 10–11쪽"
    checked: original
    note: "출처는 부분 재귀 함수의 귀납적 정의에서 코드의 자료형을 읽어 내고, 함수가 부분 재귀 함수인 것은 정확히 그것을 평가로 갖는 코드가 있을 때라는 것을 '정의의 간단한 귀결'이라 적는다(11쪽). 코드의 부호가 수 전체로의 전단사라는 것도 적는다(11쪽). 이 항목의 부호는 전단사가 아니다(표기가 아닌 수가 있다)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 줄 범위와 표준형 증명 스케치의 위치, 0자리 Zero 의 표기를 확인"
updated: 2026-12-17
---

:::statement
$\operatorname{code}$, 길이 $\operatorname{lh}$, $i$번째 성분 $(m)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이다. 기본 함수 $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$와 원시 재귀 함수의 집합 $\operatorname{PR}$은 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, $k$자리 부분함수, $\operatorname{PFun}$, 부분함수의 합성 $\operatorname{Comp}_n$과 원시 재귀 $\operatorname{Rec}$는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이며, 최소화 $\operatorname{Mn}$은 [[unbounded-minimization|최소화]]의 것이고, 부분 재귀 함수와 그 집합 $\operatorname{P}$는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. 규칙과 닫힘 $\operatorname{Clo}_R(B)$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이고, $k$자리 관계와 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. 아래에서 $k, m, n \ge 0$이고 $e, f, g, g_1, \dots, g_m \in \mathbb{Z}_{\ge 0}$이다. $\operatorname{code}(\langle g_1, \dots, g_m \rangle)$은 $m = 0$이면 $0$이다.

**표기.** $\mathbb{Z}_{\ge 0}$의 부분집합
$$
\begin{aligned}
B_{\mathrm{N}} = \{&\operatorname{code}(0, 0), \operatorname{code}(1, 1)\} \\
&\cup \{\operatorname{code}(2, k, i) : 1 \le i \le k\}
\end{aligned}
$$
와, $\mathbb{Z}_{\ge 0}$ 위의 규칙의 집합 $R_{\mathrm{N}}$을 다음 세 종류의 규칙 전체로 정한다.
- (합성 표기 규칙) $(f)_2 = m$이고 $(g_1)_2 = \dots = (g_m)_2 = n$일 때, 규칙 $(s, e)$. 여기서 $s = \langle f, g_1, \dots, g_m \rangle$이고 $e = \operatorname{code}(3, n, f, w)$, $w = \operatorname{code}(\langle g_1, \dots, g_m \rangle)$이다.
- (재귀 표기 규칙) $(f)_2 = k$이고 $(g)_2 = k + 2$일 때, 규칙 $(\langle f, g \rangle, \operatorname{code}(4, k + 1, f, g))$.
- (최소화 표기 규칙) $(g)_2 = k + 1$일 때, 규칙 $(\langle g \rangle, \operatorname{code}(5, k, g))$.

$R_{\mathrm{N}}$에서 최소화 표기 규칙을 모두 뺀 것을 $R_{\mathrm{N}}^{-}$로 쓴다. $\operatorname{Nt} = \operatorname{Clo}_{R_{\mathrm{N}}}(B_{\mathrm{N}})$의 원소를 **표기**(notation)라 하고, $\operatorname{Nt}_{\mathrm{PR}} = \operatorname{Clo}_{R_{\mathrm{N}}^{-}}(B_{\mathrm{N}})$의 원소를 **원시 재귀 표기**라 한다. 표기 $e$의 둘째 성분 $(e)_2$가 $k$이면 $e$를 **$k$자리 표기**라 한다.

**나타내는 부분함수.** $\mathbb{Z}_{\ge 0} \times \operatorname{PFun}$의 부분집합
$$
\begin{aligned}
B_{\mathrm{D}} = \{&(\operatorname{code}(0, 0), \operatorname{Zero}), \\
&(\operatorname{code}(1, 1), \operatorname{Succ})\} \\
\cup \{&(\operatorname{code}(2, k, i), \operatorname{Proj}^k_i) : \\
&1 \le i \le k\}
\end{aligned}
$$
와, $\mathbb{Z}_{\ge 0} \times \operatorname{PFun}$ 위의 규칙의 집합 $R_{\mathrm{D}}$를 다음 세 종류의 규칙 전체로 정한다.
- 합성 표기 규칙의 $f, g_1, \dots, g_m, e$와 $m$자리 부분함수 $F$, $n$자리 부분함수 $G_1, \dots, G_m$에 대하여, 규칙 $(s, (e, H))$. 여기서 $s = \langle (f, F), (g_1, G_1), \dots, (g_m, G_m) \rangle$이고 $H = \operatorname{Comp}_n(F, G_1, \dots, G_m)$이다.
- 재귀 표기 규칙의 $f, g$와 $k$자리 부분함수 $F$, $(k+2)$자리 부분함수 $G$에 대하여, 규칙 $(s, (\operatorname{code}(4, k + 1, f, g), \operatorname{Rec}(F, G)))$. 여기서 $s = \langle (f, F), (g, G) \rangle$이다.
- 최소화 표기 규칙의 $g$와 $(k+1)$자리 부분함수 $G$에 대하여, 규칙 $(\langle (g, G) \rangle, (\operatorname{code}(5, k, g), \operatorname{Mn}(G)))$.

$\operatorname{Den} = \operatorname{Clo}_{R_{\mathrm{D}}}(B_{\mathrm{D}})$로 둔다. 아래 (3)에 의해 표기 $e$마다 $(e, F) \in \operatorname{Den}$인 $F$가 정확히 하나 있다. 그것을 $\operatorname{den}(e)$로 쓰고, $e$가 **나타내는 부분함수**라 한다.

다음이 성립한다.

1. (거꾸로 읽기) $e \in \operatorname{Nt}$인 것은 정확히 다음 넷 가운데 하나가 성립할 때이고, 둘 이상이 함께 성립하는 일은 없다.
   - (i) $e \in B_{\mathrm{N}}$이다.
   - (ii) $f$가 $m$자리 표기이고 $g_1, \dots, g_m$이 $n$자리 표기인 $m$, $n$, $f$, $g_1, \dots, g_m$이 있어 $e = \operatorname{code}(3, n, f, w)$이고 $w = \operatorname{code}(\langle g_1, \dots, g_m \rangle)$이다.
   - (iii) $f$가 $k$자리 표기이고 $g$가 $(k+2)$자리 표기인 $k$, $f$, $g$가 있어 $e = \operatorname{code}(4, k + 1, f, g)$이다.
   - (iv) $g$가 $(k+1)$자리 표기인 $k$, $g$가 있어 $e = \operatorname{code}(5, k, g)$이다.

   (ii)–(iv)의 수 $m$, $n$, $k$, $f$, $g$, $g_j$는 $e$로 정해지고(예를 들어 (ii)에서 $n = (e)_2$, $f = (e)_3$, $m = \operatorname{lh}((e)_4)$, $g_j = ((e)_4)_j$이다), $f$, $g$, $g_j$는 모두 $e$보다 작다. $\operatorname{Nt}_{\mathrm{PR}} \subseteq \operatorname{Nt}$이고, $e \in \operatorname{Nt}_{\mathrm{PR}}$인 것은 정확히 (i)이거나, "표기"를 "원시 재귀 표기"로 읽은 (ii)나 (iii)이 성립할 때이다.
2. (원시 재귀성) $\{\langle e \rangle : e \in \operatorname{Nt}\}$와 $\{\langle e \rangle : e \in \operatorname{Nt}_{\mathrm{PR}}\}$는 원시 재귀인 $1$자리 관계이다. $e$가 $k$자리 표기인 $\langle e, k \rangle$ 전체와, $e$가 $k$자리 원시 재귀 표기인 $\langle e, k \rangle$ 전체는 원시 재귀인 $2$자리 관계이다.
3. (나타내는 부분함수) $(e, F) \in \operatorname{Den}$이면 $e$는 표기이고 $F$는 $(e)_2$자리 부분함수이다. 표기 $e$마다 $(e, F) \in \operatorname{Den}$인 $F$가 정확히 하나 있다. 그래서 $\operatorname{den}(e)$는 $(e)_2$자리 부분함수이고, $\operatorname{den}(\operatorname{code}(0, 0)) = \operatorname{Zero}$, $\operatorname{den}(\operatorname{code}(1, 1)) = \operatorname{Succ}$, $\operatorname{den}(\operatorname{code}(2, k, i)) = \operatorname{Proj}^k_i$이며, (1)의 (ii)–(iv)의 기호로
   $$
   \begin{aligned}
   \operatorname{den}(e) &= \operatorname{Comp}_n(\operatorname{den}(f), \\
   &\quad \operatorname{den}(g_1), \dots, \operatorname{den}(g_m)), \\
   \operatorname{den}(e) &= \operatorname{Rec}(\operatorname{den}(f), \operatorname{den}(g)), \\
   \operatorname{den}(e) &= \operatorname{Mn}(\operatorname{den}(g))
   \end{aligned}
   $$
   이다(차례로 (ii), (iii), (iv)의 경우).
4. (부분 재귀 함수) 표기 $e$마다 $\operatorname{den}(e)$는 부분 재귀 함수이다. 거꾸로 $h$가 $k$자리 부분 재귀 함수이면 $h = \operatorname{den}(e)$인 $k$자리 표기 $e$가 있다. 특히 모든 $k$에서 $\operatorname{den}(e) = \emptyset$인 $k$자리 표기 $e$가 있다.
5. (원시 재귀 표기) 원시 재귀 표기 $e$마다 $\operatorname{den}(e)$는 원시 재귀 함수이다. 거꾸로 $h$가 $k$자리 원시 재귀 함수이면 $h = \operatorname{den}(e)$인 $k$자리 원시 재귀 표기 $e$가 있다.
:::

:::english
The code $\operatorname{code}$, the length $\operatorname{lh}$ and the $i$-th entry $(m)_i$ are as in "codes of finite sequences"; $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$ and $\operatorname{PR}$ as in "primitive recursive functions"; $k$-place partial functions, $\operatorname{PFun}$, $\operatorname{Comp}_n$ and $\operatorname{Rec}$ as in "composition and primitive recursion of partial functions"; $\operatorname{Mn}$ as in "unbounded minimization"; partial recursive functions and $\operatorname{P}$ as in "partial recursive functions"; rules and $\operatorname{Clo}_R(B)$ as in "closure under rules".

**Notations.** Let $B_{\mathrm{N}}$ consist of $\operatorname{code}(0, 0)$, $\operatorname{code}(1, 1)$ and the $\operatorname{code}(2, k, i)$ with $1 \le i \le k$. Let $R_{\mathrm{N}}$ consist of the rules $(\langle f, g_1, \dots, g_m \rangle, e)$ with $e = \operatorname{code}(3, n, f, w)$ and $w = \operatorname{code}(\langle g_1, \dots, g_m \rangle)$ when $(f)_2 = m$ and every $(g_j)_2 = n$; the rules $(\langle f, g \rangle, \operatorname{code}(4, k + 1, f, g))$ when $(f)_2 = k$ and $(g)_2 = k + 2$; and the rules $(\langle g \rangle, \operatorname{code}(5, k, g))$ when $(g)_2 = k + 1$. Let $R^-_{\mathrm{N}}$ be $R_{\mathrm{N}}$ without the last kind. Elements of $\operatorname{Nt} = \operatorname{Clo}_{R_{\mathrm{N}}}(B_{\mathrm{N}})$ are **notations**, elements of $\operatorname{Nt}_{\mathrm{PR}} = \operatorname{Clo}_{R^-_{\mathrm{N}}}(B_{\mathrm{N}})$ are **primitive recursive notations**, and a notation $e$ with $(e)_2 = k$ is a **$k$-place notation**.

**Denotation.** Let $\operatorname{Den} \subseteq \mathbb{Z}_{\ge 0} \times \operatorname{PFun}$ be the closure of the pairs $(\operatorname{code}(0, 0), \operatorname{Zero})$, $(\operatorname{code}(1, 1), \operatorname{Succ})$, $(\operatorname{code}(2, k, i), \operatorname{Proj}^k_i)$ under the rules that go along with the three rules above: from $(f, F)$ and $(g_j, G_j)$ with $F$ $m$-place and $G_j$ $n$-place to $(e, H)$ with $e$ as above and $H = \operatorname{Comp}_n(F, G_1, \dots, G_m)$; from $(f, F)$, $(g, G)$ with $F$ $k$-place and $G$ $(k+2)$-place to $(\operatorname{code}(4, k + 1, f, g), \operatorname{Rec}(F, G))$; from $(g, G)$ with $G$ $(k+1)$-place to $(\operatorname{code}(5, k, g), \operatorname{Mn}(G))$. By (3), each notation $e$ has exactly one $F$ with $(e, F) \in \operatorname{Den}$; it is written $\operatorname{den}(e)$, the partial function **denoted** by $e$.

The following hold.

1. (Reading backwards) $e \in \operatorname{Nt}$ iff exactly one of the following holds: (i) $e \in B_{\mathrm{N}}$; (ii) $e = \operatorname{code}(3, n, f, \operatorname{code}(\langle g_1, \dots, g_m \rangle))$ with $f$ an $m$-place notation and the $g_j$ $n$-place notations; (iii) $e = \operatorname{code}(4, k + 1, f, g)$ with $f$ a $k$-place and $g$ a $(k+2)$-place notation; (iv) $e = \operatorname{code}(5, k, g)$ with $g$ a $(k+1)$-place notation. The numbers in (ii)–(iv) are determined by $e$, and $f$, $g$, $g_j$ are smaller than $e$. $\operatorname{Nt}_{\mathrm{PR}} \subseteq \operatorname{Nt}$, and $e \in \operatorname{Nt}_{\mathrm{PR}}$ iff (i), or (ii) or (iii) with primitive recursive notations, holds.
2. The sets $\operatorname{Nt}$ and $\operatorname{Nt}_{\mathrm{PR}}$ (as $1$-place relations) and the relations "$e$ is a $k$-place notation" and "$e$ is a $k$-place primitive recursive notation" are primitive recursive.
3. If $(e, F) \in \operatorname{Den}$, then $e$ is a notation and $F$ is $(e)_2$-place. For each notation $e$ there is exactly one such $F$. Hence $\operatorname{den}$ sends the basic notations to $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$, and in cases (ii), (iii), (iv) of (1), $\operatorname{den}(e)$ is $\operatorname{Comp}_n(\operatorname{den}(f), \operatorname{den}(g_1), \dots)$ with all the $\operatorname{den}(g_j)$, $\operatorname{Rec}(\operatorname{den}(f), \operatorname{den}(g))$ and $\operatorname{Mn}(\operatorname{den}(g))$ respectively.
4. Each $\operatorname{den}(e)$ is partial recursive. Conversely every $k$-place partial recursive function is $\operatorname{den}(e)$ for some $k$-place notation $e$. In particular, for every $k$ some $k$-place notation denotes $\emptyset$.
5. Each primitive recursive notation denotes a primitive recursive function, and every $k$-place primitive recursive function is denoted by some $k$-place primitive recursive notation.
:::

## 직관

[[partial-recursive-function|부분 재귀 함수와 재귀 함수]]는 기본 함수에서 시작해 합성, 원시 재귀, 최소화를 거듭해 얻는 함수입니다. 어떤 부분 재귀 함수를 얻은 과정은 "무엇에 어떤 연산을 했는가"를 적은 나무 모양의 기록으로 남길 수 있고, 표기는 그 기록을 수 하나로 적은 것입니다.

표기 $e$의 첫째 성분은 마지막에 쓴 연산을 알려 주는 꼬리표입니다. $0$, $1$, $2$는 기본 함수 $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$이고, $3$, $4$, $5$는 합성, 원시 재귀, 최소화입니다. 둘째 성분은 늘 그 표기가 나타내는 함수의 자리 수이고, 나머지 성분은 재료가 된 함수들의 표기입니다. 합성 $\operatorname{Comp}_n(F, G_1, \dots, G_m)$의 자리 수 $n$을 따로 적어 두는 까닭은 $m = 0$일 때 재료만으로는 $n$이 정해지지 않기 때문입니다. 규칙들이 재료의 자리 수가 맞을 것을 요구하므로, 표기의 나무에서는 늘 자리 수가 맞는 함수끼리만 합성하거나 재귀합니다.

이렇게 함수를 만든 과정이 수가 되면, 그 수를 다른 함수의 인자로 넣을 수 있습니다. 그러면 "표기 $e$를 입력 $\vec{x}$에서 계산한 기록"도 수로 적고 그것이 바른 기록인지를 원시 재귀 관계로 판정할 수 있게 되는데, (2)가 그 판정의 첫걸음입니다. 부호의 성분은 부호보다 작으므로((1)의 마지막 문장), 어떤 수가 표기인지는 더 작은 수들이 표기인지로 정해지고, 이것을 값의 경로 재귀로 적으면 원시 재귀 관계가 됩니다.

표기 하나는 함수 하나를 나타내지만, 한 함수를 나타내는 표기는 여럿일 수 있습니다. 표기는 함수 자체가 아니라 함수를 만든 과정이기 때문입니다.

## 성질의 증명

:::proof
아래에서 "부호의 (n)"은 [[code-of-finite-sequence|유한열의 부호]]의 (n)이고, "닫힘의 (n)"은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (n)이다. 부호의 (1)에 의해 $\operatorname{code}$는 단사이고, 부호의 (3)(ii), (iii)에 의해 $s$의 부호 $m$에서 $\operatorname{lh}(m) = \operatorname{len}(s)$, $(m)_i = s(i)$이다. 그래서 두 부호가 같으면 길이와 성분이 모두 같다.

**(1)** 닫힘의 (2), (5)에 의해 $e \in \operatorname{Nt}$인 것은 정확히 $e \in B_{\mathrm{N}}$이거나, 전제가 모두 $\operatorname{Nt}$에 드는 $R_{\mathrm{N}}$의 규칙의 결론일 때이다. 합성 표기 규칙의 결론으로서의 $e$는 전제 $f$, $g_1, \dots, g_m$이 표기이고 규칙의 조건 $(f)_2 = m$, $(g_j)_2 = n$이 성립하는 $e = \operatorname{code}(3, n, f, \operatorname{code}(\langle g_1, \dots, g_m \rangle))$이다. 이것이 (ii)이다. (iii), (iv)도 같다. $B_{\mathrm{N}}$의 원소의 첫째 성분은 $0$, $1$, $2$이고 세 규칙의 결론의 첫째 성분은 $3$, $4$, $5$이므로, (i)–(iv) 가운데 둘이 함께 성립하지 않는다. (ii)에서 $e = \operatorname{code}(3, n, f, w)$이면 $n = (e)_2$, $f = (e)_3$, $w = (e)_4$이고, $w = \operatorname{code}(\langle g_1, \dots, g_m \rangle)$에서 $m = \operatorname{lh}(w)$, $g_j = (w)_j$이다. (iii), (iv)도 같다. 부호의 (2)(i)에 의해 성분은 부호보다 작으므로 $f = (e)_3 < e$이고 $g_j = (w)_j < w = (e)_4 < e$이다.

$R_{\mathrm{N}}^{-} \subseteq R_{\mathrm{N}}$이므로 닫힘의 (6)에 의해 $\operatorname{Nt}_{\mathrm{PR}} \subseteq \operatorname{Nt}$이다. $\operatorname{Nt}_{\mathrm{PR}}$에 같은 논법을 쓰면 마지막 문장이 나온다. 최소화 표기 규칙의 결론은 $R_{\mathrm{N}}^{-}$에 없으므로 (iv)는 빠진다.

**(3)** 세 단계로 보인다.

(가) $(e, F) \in \operatorname{Den}$이면 $e \in \operatorname{Nt}$이고 $F$는 $(e)_2$자리이다. $Q$를 $e \in \operatorname{Nt}$이고 $F$가 $(e)_2$자리 부분함수인 $(e, F)$ 전체로 두고 닫힘의 (4)를 쓴다. $B_{\mathrm{D}}$의 원소는 $Q$에 든다. 예를 들어 $\operatorname{Zero}$는 $0$자리이고 $(\operatorname{code}(0, 0))_2 = 0$이다. 합성 규칙의 전제 $(f, F)$, $(g_j, G_j)$가 $Q$에 들면 $f$, $g_j$는 표기이고, 규칙의 조건 $(f)_2 = m$, $(g_j)_2 = n$에 의해 합성 표기 규칙으로 $e \in \operatorname{Nt}$이며, $\operatorname{Comp}_n(F, G_1, \dots, G_m)$은 $n = (e)_2$자리이다([[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (2)). 재귀 규칙에서 $\operatorname{Rec}(F, G)$는 $(k + 1)$자리이고(같은 항목의 (3)), 최소화 규칙에서 $\operatorname{Mn}(G)$는 $k$자리이다([[unbounded-minimization|최소화]]의 (1)). 따라서 $\operatorname{Den} \subseteq Q$이다.

(나) 표기 $e$마다 $(e, F) \in \operatorname{Den}$인 $F$가 있다. $Q'$을 그런 $F$가 있는 $e$ 전체로 두고 $\operatorname{Nt}$에 닫힘의 (4)를 쓴다. $B_{\mathrm{N}} \subseteq Q'$이다. 합성 표기 규칙의 전제 $f$, $g_j$가 $Q'$에 들어 $(f, F), (g_j, G_j) \in \operatorname{Den}$이면, (가)에 의해 $F$는 $(f)_2 = m$자리, $G_j$는 $n$자리이므로 $\operatorname{Den}$의 합성 규칙을 쓸 수 있고 결론 $e$는 $Q'$에 든다. 다른 두 규칙도 같다.

(다) 하나뿐이다. $Q''$을 "$(e, F') \in \operatorname{Den}$이면 $F' = F$"인 $(e, F) \in \operatorname{Den}$ 전체로 두고 $\operatorname{Den}$에 닫힘의 (4)를 쓴다. $(e, F) \in B_{\mathrm{D}}$이고 $(e, F') \in \operatorname{Den}$이라 하자. 닫힘의 (5)에 의해 $(e, F')$은 $B_{\mathrm{D}}$의 원소이거나 $R_{\mathrm{D}}$의 규칙의 결론이다. $R_{\mathrm{D}}$의 규칙의 결론 $(e', H)$에서 $(e')_1$은 $3$, $4$, $5$이고 $(e)_1$은 $0$, $1$, $2$이므로 $(e, F') \in B_{\mathrm{D}}$이고, $\operatorname{code}$의 단사성에 의해 $B_{\mathrm{D}}$에서 첫째 성분이 $e$인 원소는 하나뿐이므로 $F' = F$이다. 다음으로 $(e, H)$가 합성 규칙의 결론이고 전제 $(f, F)$, $(g_j, G_j)$가 $\operatorname{Den} \cap Q''$에 든다고 하자. $(e, H') \in \operatorname{Den}$이면, 같은 까닭으로 $(e, H')$은 합성 규칙의 결론이고, 그 규칙의 $e = \operatorname{code}(3, n', f', \operatorname{code}(\langle g'_1, \dots, g'_{m'} \rangle))$에서 $\operatorname{code}$의 단사성에 의해 $n' = n$, $f' = f$, $m' = m$, $g'_j = g_j$이다. 그 전제를 $(f, F'), (g_j, G'_j) \in \operatorname{Den}$이라 하면 $Q''$의 조건에서 $F' = F$, $G'_j = G_j$이므로 $H' = \operatorname{Comp}_n(F, G_1, \dots, G_m) = H$이다. 재귀 규칙과 최소화 규칙도 같다. 따라서 $\operatorname{Den} \subseteq Q''$이다.

(가)–(다)에 의해 $\operatorname{den}(e)$가 정해지고 $(e)_2$자리이다. $\operatorname{den}$의 값의 식은 $B_{\mathrm{D}}$와 $R_{\mathrm{D}}$의 규칙이 $\operatorname{Den}$에 주는 원소를 (다)로 읽은 것이다. 예를 들어 (ii)의 $e$에서 $(f, \operatorname{den}(f))$, $(g_j, \operatorname{den}(g_j))$는 $\operatorname{Den}$의 원소이고 (가)에 의해 자리 수가 맞으므로 합성 규칙에 의해 $(e, \operatorname{Comp}_n(\operatorname{den}(f), \dots)) \in \operatorname{Den}$이다.

**(4)** 첫 문장: $\operatorname{den}(e) \in \operatorname{P}$인 표기 $e$ 전체에 닫힘의 (4)를 쓴다. [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (1)에 의해 기본 함수는 $\operatorname{P}$에 들고 $\operatorname{P}$는 $\operatorname{Comp}_n$, $\operatorname{Rec}$, $\operatorname{Mn}$에 대해 닫혀 있으므로, (3)의 식에서 결론이 된다.

마지막 문장을 먼저 보인다. $k$가 주어지면 $o = \operatorname{code}(3, k + 1, \operatorname{code}(0, 0), 0)$은 합성 표기 규칙($m = 0$, $f = \operatorname{code}(0, 0)$)에 의해 $(k + 1)$자리 표기이고, (3)에 의해 $\operatorname{den}(o) = \operatorname{Comp}_{k+1}(\operatorname{Zero})$는 값이 늘 $0$인 전역 $(k+1)$자리 부분함수이다. $u = \operatorname{code}(3, k + 1, \operatorname{code}(1, 1), \operatorname{code}(\langle o \rangle))$는 $(k+1)$자리 표기이고 $\operatorname{den}(u) = \operatorname{Comp}_{k+1}(\operatorname{Succ}, \operatorname{den}(o))$는 값이 늘 $1$인 전역 부분함수이다. $\operatorname{code}(5, k, u)$는 $k$자리 표기이고 $\operatorname{den}(\operatorname{code}(5, k, u)) = \operatorname{Mn}(\operatorname{den}(u))$이다. $\operatorname{den}(u)$의 값이 $0$인 곳이 없으므로 영점 후보가 없고, 이 부분함수는 $\emptyset$이다.

둘째 문장: $Q$를 "$h$가 $k$자리이면 $h = \operatorname{den}(e)$인 $k$자리 표기 $e$가 있다"가 모든 $k$에서 성립하는 $h \in \operatorname{PFun}$ 전체로 두고 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (2)(귀납 원리)를 쓴다. $\emptyset \in Q$임은 위에서 보았다. $\emptyset$이 아닌 부분함수의 자리 수는 하나뿐이다([[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(i)).
- (a) 기본 함수는 $\emptyset$이 아니고, $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$는 차례로 $\operatorname{code}(0, 0)$, $\operatorname{code}(1, 1)$, $\operatorname{code}(2, k, i)$가 나타낸다.
- (b) $h = \operatorname{Comp}_n(F, G_1, \dots, G_m)$이고 $F$가 $m$자리, $G_j$가 $n$자리이며 모두 $\operatorname{P} \cap Q$에 든다고 하자. $h = \emptyset$이면 $h \in Q$이다. 아니면 $h$의 자리 수는 $n$ 하나뿐이다. $Q$에 의해 $F = \operatorname{den}(f)$인 $m$자리 표기 $f$와 $G_j = \operatorname{den}(g_j)$인 $n$자리 표기 $g_j$가 있고, $e = \operatorname{code}(3, n, f, \operatorname{code}(\langle g_1, \dots, g_m \rangle))$는 $n$자리 표기이며 (3)에 의해 $\operatorname{den}(e) = h$이다.
- (c), (d) $\operatorname{Rec}(F, G)$와 $\operatorname{Mn}(G)$도 같다. 재귀 표기 규칙과 최소화 표기 규칙의 결론의 자리 수가 $\operatorname{Rec}(F, G)$, $\operatorname{Mn}(G)$의 자리 수와 같기 때문이다.

따라서 $\operatorname{P} \subseteq Q$이다.

**(5)** 첫 문장: $\operatorname{den}(e) \in \operatorname{PR}$인 표기 $e$ 전체에 $\operatorname{Nt}_{\mathrm{PR}}$에 대한 닫힘의 (4)를 쓴다. 기본 함수는 원시 재귀 함수이다. 합성 표기 규칙의 전제가 원시 재귀 함수를 나타내면 그것들은 전역이므로, [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (4)에 의해 부분함수의 합성 $\operatorname{Comp}_n(\operatorname{den}(f), \dots)$은 원시 재귀 함수의 합성과 같고, [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 원시 재귀 함수이다. 재귀 표기 규칙도 같다.

둘째 문장: [[primitive-recursive-function|원시 재귀 함수]]의 (5)(귀납 원리)를, $h$의 자리 수 $k$에 대해 $h = \operatorname{den}(e)$인 $k$자리 원시 재귀 표기 $e$가 있는 $h \in \operatorname{Fun}$ 전체에 쓴다. 원시 재귀 함수의 자리 수는 하나뿐이다(같은 항목의 (1)). 기본 함수는 $B_{\mathrm{N}}$의 원소가 나타낸다. 합성과 원시 재귀는 (4)의 (b), (c)와 같고, 전역 함수에서 부분함수의 $\operatorname{Comp}_n$, $\operatorname{Rec}$가 원시 재귀 함수의 것과 같다는 것을 다시 쓴다.

**(2)** [[course-of-values-recursion|값의 경로 재귀와 동시 재귀]]의 (4)를 $k = 0$으로 쓴다. 수 $e$, $c$에 대한 다음 다섯 조건의 합집합을 $S(e, c)$라 하자. 아래에서 $E(a)$는 $(c)_{a+1} = 1$의 줄임이다.
- (S1) $e = \operatorname{code}(0, 0)$이거나 $e = \operatorname{code}(1, 1)$이다.
- (S2) $\operatorname{lh}(e) = 3$, $(e)_1 = 2$이고 $1 \le (e)_3 \le (e)_2$이다.
- (S3) $\operatorname{lh}(e) = 4$, $(e)_1 = 3$, $E((e)_3)$, $((e)_3)_2 = \operatorname{lh}((e)_4)$이고, $1 \le j \le \operatorname{lh}((e)_4)$인 모든 $j$에서 $a = ((e)_4)_j$가 $E(a)$이고 $(a)_2 = (e)_2$이다.
- (S4) $\operatorname{lh}(e) = 4$, $(e)_1 = 4$, $E((e)_3)$, $E((e)_4)$, $((e)_3)_2 + 1 = (e)_2$, $((e)_4)_2 = (e)_2 + 1$이다.
- (S5) $\operatorname{lh}(e) = 3$, $(e)_1 = 5$, $E((e)_3)$, $((e)_3)_2 = (e)_2 + 1$이다.

부호의 (4)와 (5)(i), [[primitive-recursive-relation|원시 재귀 관계]]의 (1)–(3)에 의해 $S$는 원시 재귀인 $2$자리 관계이다. 따라서 [[course-of-values-recursion|값의 경로 재귀와 동시 재귀]]의 (4)에 의해, 모든 $e$에서 "$R(e)$인 것은 정확히 $S(e, \operatorname{cv}_{\chi_R}(e))$일 때"인 $1$자리 관계 $R$이 정확히 하나 있고 원시 재귀 관계이다. $R_0 = \{\langle e \rangle : e \in \operatorname{Nt}\}$가 이 조건을 만족함을 보이면 $R = R_0$이다.

$c = \operatorname{cv}_{\chi_{R_0}}(e)$로 두면 같은 항목의 (1)(ii)에 의해 $a < e$인 $a$에서 $(c)_{a+1} = \chi_{R_0}(a)$이므로, $a < e$이면 $E(a)$는 "$a$가 표기이다"와 같다. (S3)–(S5)에 나오는 $(e)_3$, $(e)_4$, $((e)_4)_j$는 (1)의 증명에서처럼 $e$보다 작다. $(e)_1 = 4$이고 $\operatorname{lh}(e) = 4$인 수는 부호의 (1)에 의해 어떤 $k'$, $f$, $g$로 $\operatorname{code}(4, k', f, g)$ 꼴이고 $k' = (e)_2$이다. 그래서 (S4)는 "$(e)_2 = k + 1$이고 $f$가 $k$자리 표기, $g$가 $(k+2)$자리 표기"와 같고, 이것은 (1)의 (iii)이다. 같은 방법으로 (S1)과 (S2)는 (i), (S3)은 (ii), (S5)는 (iv)와 같다. (S3)에서 $(e)_4$는 길이가 $\operatorname{lh}((e)_4)$이고 성분이 $((e)_4)_j$인 기호열의 부호이다. 따라서 (1)에 의해 $e \in \operatorname{Nt}$인 것은 정확히 $S(e, c)$일 때이다.

$\operatorname{Nt}_{\mathrm{PR}}$는 (S5)를 뺀 관계로 같은 논법을 쓴다. $e$가 $k$자리 표기인 $\langle e, k \rangle$ 전체는 "$e \in \operatorname{Nt}$이고 $(e)_2 = k$"이므로 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)–(3)에 의해 원시 재귀 관계이고, 원시 재귀 표기도 같다.
:::

## 예시와 반례

:::example[덧셈의 표기]
[[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (2)에 의해 덧셈은 $\operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Comp}_3(\operatorname{Succ}, \operatorname{Proj}^3_3))$입니다. 그 과정을 표기로 적어 봅니다.
- $p = \operatorname{code}(2, 1, 1)$은 $\operatorname{Proj}^1_1$을 나타내는 $1$자리 표기입니다.
- $q = \operatorname{code}(2, 3, 3)$은 $\operatorname{Proj}^3_3$을 나타내는 $3$자리 표기입니다.
- $\operatorname{code}(1, 1)$은 $1$자리이므로 합성 표기 규칙($m = 1$, $n = 3$)에 의해 $g = \operatorname{code}(3, 3, \operatorname{code}(1, 1), \operatorname{code}(\langle q \rangle))$는 $\operatorname{Comp}_3(\operatorname{Succ}, \operatorname{Proj}^3_3)$을 나타내는 $3$자리 표기입니다.
- $(p)_2 = 1$이고 $(g)_2 = 3 = 1 + 2$이므로 재귀 표기 규칙에 의해 $\operatorname{code}(4, 2, p, g)$는 덧셈을 나타내는 $2$자리 원시 재귀 표기입니다.

이 표기는 수로는 매우 큽니다. 예를 들어 $\operatorname{code}(0, 0) = 2$, $\operatorname{code}(1, 1) = 24$이지만 $\operatorname{code}(2, 1) = 96$이고 $\operatorname{code}(2, 1, 1) = 3 \cdot 2^{96}$입니다.
:::

:::example[같은 함수의 두 표기]
$p = \operatorname{code}(2, 1, 1)$은 $\operatorname{Proj}^1_1$, 곧 값이 $x$인 $1$자리 함수를 나타냅니다. $p$는 $1$자리이므로 합성 표기 규칙($m = 1$, $n = 1$)에 의해 $p' = \operatorname{code}(3, 1, p, \operatorname{code}(\langle p \rangle))$도 $1$자리 표기이고, (3)에 의해 $\operatorname{den}(p') = \operatorname{Comp}_1(\operatorname{Proj}^1_1, \operatorname{Proj}^1_1)$도 값이 $x$인 $1$자리 함수입니다. $p$와 $p'$은 첫째 성분이 $2$와 $3$으로 다르므로 다른 수입니다. 같은 일을 되풀이하면 같은 함수를 나타내는 표기를 끝없이 만들 수 있습니다.
:::

:::example[최소화로 쓴 Zero]
$\operatorname{Proj}^1_1$을 나타내는 $p = \operatorname{code}(2, 1, 1)$은 $1 = 0 + 1$자리이므로, 최소화 표기 규칙($k = 0$)에 의해 $\operatorname{code}(5, 0, p)$는 $0$자리 표기입니다. 그것이 나타내는 $\operatorname{Mn}(\operatorname{Proj}^1_1)$은 $\varepsilon$에서 "$\operatorname{Proj}^1_1(y) = y$가 $0$인 가장 작은 $y$", 곧 $0$을 값으로 가지므로 $\operatorname{Zero}$와 같습니다. 그러나 이 표기는 최소화 표기 규칙의 결론이고 첫째 성분이 $5$이므로 (1)에 의해 원시 재귀 표기가 아닙니다. 원시 재귀 함수를 나타내는 표기가 모두 원시 재귀 표기인 것은 아닙니다.
:::

:::counterexample[자리 수가 맞지 않는 부호]
$e = \operatorname{code}(3, 1, \operatorname{code}(1, 1), 0)$은 꼬리표가 $3$이지만 표기가 아닙니다. (1)의 (ii)라면 $m = \operatorname{lh}((e)_4) = \operatorname{lh}(0) = 0$이므로 $f = \operatorname{code}(1, 1)$이 $0$자리 표기여야 하는데, $(\operatorname{code}(1, 1))_2 = 1$입니다. 함수로 말하면 $1$자리 함수 $\operatorname{Succ}$에 안쪽 함수를 하나도 넣지 않는 합성은 규칙에 없습니다. 이런 수에는 $\operatorname{den}$이 정해지지 않습니다.
:::

## 확인 질문

:::check[code(1, 1)과 code(2, 3, 3)은 각각 몇 자리 표기인가?]
둘째 성분을 읽으면 됩니다. $\operatorname{code}(1, 1)$은 $1$자리 표기이고 $\operatorname{Succ}$를 나타냅니다. $\operatorname{code}(2, 3, 3)$은 $1 \le 3 \le 3$이므로 $B_{\mathrm{N}}$의 원소이고, $3$자리 표기이며 $\operatorname{Proj}^3_3$을 나타냅니다.
:::

:::check[code(5, 1, code(2, 1, 1))은 표기인가?]
아닙니다. (1)의 (iv)라면 $k = 1$이므로 $g = \operatorname{code}(2, 1, 1)$이 $2$자리 표기여야 하지만 $(g)_2 = 1$입니다. 최소화하는 변수는 $g$의 마지막 자리이므로, $1$자리 함수를 최소화하면 $0$자리 부분함수가 나옵니다. 그래서 $\operatorname{code}(5, 0, \operatorname{code}(2, 1, 1))$은 표기입니다.
:::

:::check[원시 재귀 표기가 나타내는 함수는 왜 늘 전역인가?]
(5)에 의해 원시 재귀 표기가 나타내는 함수는 원시 재귀 함수이고, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 정의에서 $k$자리 함수, 곧 길이 $k$인 모든 기호열에서 값을 갖는 함수이기 때문입니다. 정의되지 않는 곳이 생기는 연산은 최소화뿐이고, 원시 재귀 표기에는 최소화 표기 규칙이 쓰이지 않습니다.
:::
