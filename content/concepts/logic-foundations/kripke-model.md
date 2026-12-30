---
title: 크립키 모형
title_en: Kripke Model
aliases: [직관주의 논리의 크립키 모형, 크립키 의미론, 가능세계 모형, Kripke model, Kripke semantics, relational model for intuitionistic logic]
kind: definition
field: logic-foundations
msc: ["03B20"]
level: undergrad
summary: "부분순서로 이어진 세계들과, 세계마다 어떤 명제 변수가 참인지를 순서를 따라 줄지 않게 정한 것이 크립키 모형이다. 조건문과 부정의 참은 그 위의 모든 세계를 보고 정한다. 한 번 참인 논리식은 위의 세계에서도 참이라는 것과, 세계가 하나인 모형이 진릿값 할당과 같다는 것, 위로 닫힌 부분으로 제한해도 참이 바뀌지 않는다는 것을 증명한다."
requires: [propositional-formula, recursion-on-propositional-formulas, partial-order, power-set, subset, truth-assignment, intuitionistic-natural-deduction]
sources:
  - ref: open-logic-project-text
    loc: "Relational models 절(intuitionistic logic), 모형과 세계에서의 참의 정의, content/intuitionistic-logic/semantics/relational-models.tex:20–52, 연습문제와 단조성 명제, 같은 파일:54–70; Semantic Notions 절, content/intuitionistic-logic/semantics/semantic-notions.tex:13–20(귀결), 42–59(제한); Propositions 절, content/intuitionistic-logic/semantics/propositions.tex:13–50; Intuitionistic Logic 절(beyond first-order logic)의 크립키 모형, content/first-order-logic/beyond/intuitionistic-logic.tex:200–219"
    checked: original
    note: "출처는 참을 논리식에 대한 귀납적 정의로 적는다. 논리식이 참인 세계의 집합은 Propositions 절에서 따로 재귀로 정하고, 세계에서 참인 것과 그 집합에 드는 것이 같다는 것을 연습으로 남긴다. 이 항목은 같은 재귀로 집합을 먼저 정하고, 그 집합에 든다는 것을 참이라고 정했다. beyond/intuitionistic-logic.tex 의 모형은 순서에 가장 작은 원소가 있을 것을 요구한다. (2)는 출처의 단조성 명제, (4)(i)은 출처의 연습문제이고 출처는 둘의 증명을 연습으로 남긴다. (5)는 출처가 세계 하나의 위쪽 전체로 제한하는 것을 위로 닫힌 부분집합으로 제한하는 것으로 넓혀 적었다. 출처는 순서를 R 로 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직관의 까닭에 빠진 경우, 출처의 줄 번호를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식, $\mathrm{PVar}$, $\mathrm{Frm}$과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, 부분순서집합과 $\succeq$는 [[partial-order|부분순서]]의 것이며, $\mathscr{P}(W)$는 $W$의 [[power-set|멱집합]]이다. 할당과 $v \models A$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. $A$, $B$는 논리식이고 $\Gamma \subseteq \mathrm{Frm}$이다.

**크립키 모형.** 다음 두 조건을 만족하는 $W$, $\preceq$, $V$의 묶음 $\mathcal{K} = (W, \preceq, V)$를 **크립키 모형**(Kripke model)이라 한다.

- (순서) $(W, \preceq)$는 부분순서집합이고 $W \ne \emptyset$이다.
- (유지) $V : \mathrm{PVar} \to \mathscr{P}(W)$는 함수이고, 모든 명제 변수 $p$와 모든 $w, u \in W$에서 $w \in V(p)$이고 $w \preceq u$이면 $u \in V(p)$이다.

$W$의 원소를 $\mathcal{K}$의 **세계**(world)라 하고, $w \preceq u$일 때 $u$가 $w$의 **위에 있다**고 한다. $w$는 $w$의 위에 있다. $W$의 부분집합 $U$가 **위로 닫혀 있다**(upward closed)는 것은 $w \in U$이고 $w \preceq u$이면 $u \in U$라는 것이다. (유지)는 모든 $V(p)$가 위로 닫혀 있다는 것이다.

**세계에서의 참.** [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 (3)을 $Y = \mathscr{P}(W)$로 써서, 모든 $n \in \mathbb{N}$과 모든 논리식 $A$, $B$에서 다음을 만족하는 하나뿐인 함수 $T_{\mathcal{K}} : \mathrm{Frm} \to \mathscr{P}(W)$를 정한다.
$$
\begin{aligned}
T_{\mathcal{K}}(\bot) &= \emptyset, \\
T_{\mathcal{K}}(p_n) &= V(p_n), \\
T_{\mathcal{K}}((A \land B)) &= T_{\mathcal{K}}(A) \cap T_{\mathcal{K}}(B), \\
T_{\mathcal{K}}((A \lor B)) &= T_{\mathcal{K}}(A) \cup T_{\mathcal{K}}(B), \\
T_{\mathcal{K}}((A \to B)) &= \{w \in W : \\
&\quad \text{모든 } u \succeq w \text{에서} \\
&\quad u \notin T_{\mathcal{K}}(A) \text{ 또는} \\
&\quad u \in T_{\mathcal{K}}(B)\}, \\
T_{\mathcal{K}}(\neg A) &= \{w \in W : \\
&\quad \text{모든 } u \succeq w \text{에서} \\
&\quad u \notin T_{\mathcal{K}}(A)\}
\end{aligned}
$$
$w \in T_{\mathcal{K}}(A)$일 때 $A$가 세계 $w$에서 **참이다**(true at $w$)라 하고 $\mathcal{K}, w \Vdash A$로, 그렇지 않을 때 $\mathcal{K}, w \nVdash A$로 쓴다. 모형이 분명하면 $w \Vdash A$, $w \nVdash A$로 쓴다. $\Gamma$의 모든 원소 $B$에서 $w \Vdash B$일 때 $w \Vdash \Gamma$로 쓴다.

**귀결.** 모든 크립키 모형 $\mathcal{K}$와 그 모든 세계 $w$에서 "$w \Vdash \Gamma$이면 $w \Vdash A$"일 때 $\Gamma \Vdash A$로 쓰고, 그렇지 않을 때 $\Gamma \nVdash A$로 쓴다. $\emptyset \Vdash A$를 $\Vdash A$로도 쓴다. 기호 $\Vdash$의 왼쪽이 세계이면 세계에서의 참이고, 논리식의 집합이면 귀결이다.

다음이 성립한다. (1), (2), (4), (5)에서 $\mathcal{K} = (W, \preceq, V)$는 크립키 모형이고 $w, u \in W$이다.

1. (참의 조건)
   - (i) $w \nVdash \bot$이다. $w \Vdash p_n$인 것은 정확히 $w \in V(p_n)$일 때이다.
   - (ii) $w \Vdash (A \land B)$인 것은 정확히 $w \Vdash A$이고 $w \Vdash B$일 때이다.
   - (iii) $w \Vdash (A \lor B)$인 것은 정확히 $w \Vdash A$이거나 $w \Vdash B$일 때이다.
   - (iv) $w \Vdash (A \to B)$인 것은 정확히 $w \preceq u$이고 $u \Vdash A$인 모든 $u$에서 $u \Vdash B$일 때이다.
   - (v) $w \Vdash \neg A$인 것은 정확히 $w \preceq u$이고 $u \Vdash A$인 $u$가 없을 때이다.
2. (단조성) $w \Vdash A$이고 $w \preceq u$이면 $u \Vdash A$이다. $w \Vdash \Gamma$이고 $w \preceq u$이면 $u \Vdash \Gamma$이다.
3. (세계가 하나인 모형) $W = \{c\}$인 크립키 모형 $\mathcal{K}$에서, $c \in V(p)$일 때 $v(p) = T$이고 그 밖에 $v(p) = F$인 할당을 $v$라 하면, 모든 논리식 $A$에서 $\mathcal{K}, c \Vdash A$인 것은 정확히 $v \models A$일 때이다. 모든 할당은 이렇게 얻어진다.
4. (부정)
   - (i) $w \Vdash \neg A$인 것은 정확히 $w \Vdash (A \to \bot)$일 때이다.
   - (ii) $w \Vdash \neg\neg A$인 것은 정확히 $w \preceq u$인 모든 $u$마다 $u \preceq u'$이고 $u' \Vdash A$인 $u' \in W$가 있을 때이다.
5. (제한) $U \subseteq W$가 공집합이 아니고 위로 닫혀 있으면, $\preceq$를 $U$로 제한한 순서와 $V_U(p) = V(p) \cap U$로 정한 $\mathcal{K}_U = (U, \preceq, V_U)$는 크립키 모형이고, 모든 $w \in U$와 모든 논리식 $A$에서 $\mathcal{K}_U, w \Vdash A$인 것은 정확히 $\mathcal{K}, w \Vdash A$일 때이다. 세계 $w$마다 $\{u \in W : w \preceq u\}$는 이런 $U$이다.
:::

:::english
Let $A$, $B$ be formulas and $\Gamma \subseteq \mathrm{Frm}$.

**Kripke models.** A **Kripke model** is a triple $\mathcal{K} = (W, \preceq, V)$ such that

- (order) $(W, \preceq)$ is a partially ordered set and $W \ne \emptyset$;
- (persistence) $V : \mathrm{PVar} \to \mathscr{P}(W)$ is a function, and whenever $w \in V(p)$ and $w \preceq u$ we have $u \in V(p)$.

The elements of $W$ are the **worlds** of $\mathcal{K}$; if $w \preceq u$, we say that $u$ lies above $w$. A subset $U$ of $W$ is **upward closed** if $w \in U$ and $w \preceq u$ imply $u \in U$.

**Truth at a world.** By recursion on formulas there is exactly one function $T_{\mathcal{K}} : \mathrm{Frm} \to \mathscr{P}(W)$ such that
$$
\begin{aligned}
T_{\mathcal{K}}(\bot) &= \emptyset, \\
T_{\mathcal{K}}(p_n) &= V(p_n), \\
T_{\mathcal{K}}((A \land B)) &= T_{\mathcal{K}}(A) \cap T_{\mathcal{K}}(B), \\
T_{\mathcal{K}}((A \lor B)) &= T_{\mathcal{K}}(A) \cup T_{\mathcal{K}}(B), \\
T_{\mathcal{K}}((A \to B)) &= \{w \in W : \\
&\quad \text{for all } u \succeq w, \\
&\quad u \notin T_{\mathcal{K}}(A) \text{ or} \\
&\quad u \in T_{\mathcal{K}}(B)\}, \\
T_{\mathcal{K}}(\neg A) &= \{w \in W : \\
&\quad \text{for all } u \succeq w, \\
&\quad u \notin T_{\mathcal{K}}(A)\}.
\end{aligned}
$$
If $w \in T_{\mathcal{K}}(A)$, we say that $A$ is **true at $w$** and write $\mathcal{K}, w \Vdash A$, or $w \Vdash A$; otherwise we write $w \nVdash A$. We write $w \Vdash \Gamma$ if $w \Vdash B$ for every $B \in \Gamma$.

**Entailment.** We write $\Gamma \Vdash A$ if, for every Kripke model $\mathcal{K}$ and every world $w$ of it, $w \Vdash \Gamma$ implies $w \Vdash A$; otherwise $\Gamma \nVdash A$. We also write $\Vdash A$ for $\emptyset \Vdash A$.

The following hold, where in (1), (2), (4), (5) $\mathcal{K} = (W, \preceq, V)$ is a Kripke model and $w, u \in W$.

1. (Truth conditions)
   - (i) $w \nVdash \bot$; and $w \Vdash p_n$ if and only if $w \in V(p_n)$.
   - (ii) $w \Vdash (A \land B)$ if and only if $w \Vdash A$ and $w \Vdash B$.
   - (iii) $w \Vdash (A \lor B)$ if and only if $w \Vdash A$ or $w \Vdash B$.
   - (iv) $w \Vdash (A \to B)$ if and only if $u \Vdash B$ for every $u$ with $w \preceq u$ and $u \Vdash A$.
   - (v) $w \Vdash \neg A$ if and only if there is no $u$ with $w \preceq u$ and $u \Vdash A$.
2. (Monotonicity) If $w \Vdash A$ and $w \preceq u$, then $u \Vdash A$. If $w \Vdash \Gamma$ and $w \preceq u$, then $u \Vdash \Gamma$.
3. (One world) If $W = \{c\}$ and $v$ is the assignment with $v(p) = T$ exactly when $c \in V(p)$, then $\mathcal{K}, c \Vdash A$ if and only if $v \models A$, for every formula $A$. Every assignment arises in this way.
4. (Negation)
   - (i) $w \Vdash \neg A$ if and only if $w \Vdash (A \to \bot)$.
   - (ii) $w \Vdash \neg\neg A$ if and only if for every $u$ with $w \preceq u$ there is $u' \in W$ with $u \preceq u'$ and $u' \Vdash A$.
5. (Restriction) If $U \subseteq W$ is nonempty and upward closed, then $\mathcal{K}_U = (U, \preceq, V_U)$, with the restricted order and $V_U(p) = V(p) \cap U$, is a Kripke model, and $\mathcal{K}_U, w \Vdash A$ if and only if $\mathcal{K}, w \Vdash A$ for every $w \in U$ and every formula $A$. For each world $w$, the set $\{u \in W : w \preceq u\}$ is such a $U$.
:::

## 직관

사건을 조사하는 사람의 수첩을 떠올려 봅시다. 어느 시점까지 확인한 사실만 수첩에 적혀 있고, 조사가 나아가면 적힌 것이 늘어날 수는 있어도 지워지지는 않습니다. 앞으로 어떤 단서가 나올지는 정해지지 않아서 수첩의 미래는 여러 갈래입니다. 세계는 이런 "지금까지 확인한 상태" 하나이고, $w \preceq u$는 상태 $w$에서 조사가 나아가 $u$가 될 수 있다는 뜻입니다. (유지)는 적은 것이 지워지지 않는다는 조건입니다.

이 비유로 읽으면 참의 조건이 자연스럽습니다. "$A$이거나 $B$"는 지금 어느 한쪽을 확인했을 때만 참입니다. "$A$이면 $B$"는 지금 $A$를 몰라도, 앞으로 어떤 상태에서든 $A$를 확인하면 그때 $B$도 확인되어 있다는 약속입니다. "$A$가 아니다"는 앞으로 어떤 갈래로 가도 $A$가 확인되는 일이 없다는 뜻입니다. 지금 $A$가 적혀 있지 않다는 것보다 훨씬 강한 말입니다. 그래서 $w \nVdash A$와 $w \Vdash \neg A$를 구별해야 합니다.

비유와 달리 수학의 모형에는 시간이 없습니다. 세계의 집합과 순서와 $V$가 한꺼번에 주어진 대상일 뿐이고, "앞으로"는 순서에서 위에 있다는 말입니다. 세계가 하나뿐이면 앞으로가 지금과 같아서, (3)이 말하듯 보통의 진릿값 할당으로 돌아갑니다.

## 성질의 증명

:::proof
**(1)** 재귀식을 옮겨 적은 것이다. $u \succeq w$는 $w \preceq u$이다. (iv)에서 "$u \notin T_{\mathcal{K}}(A)$ 또는 $u \in T_{\mathcal{K}}(B)$"는 "$u \Vdash A$이면 $u \Vdash B$"와 같다.

**(2)** 논리식에 대한 귀납([[propositional-formula|명제 논리식]]의 (2))으로, 모든 $w \preceq u$에서 $w \Vdash A$이면 $u \Vdash A$임을 보인다. $w \preceq u$라 하자.

- $\bot$: $w \Vdash \bot$인 $w$가 없으므로 보일 것이 없다.
- $p_n$: (유지)이다.
- $\neg A$: $w \Vdash \neg A$이고 $u \preceq u'$이면 추이성에 의해 $w \preceq u'$이므로 $u' \nVdash A$이다. 따라서 $u \Vdash \neg A$이다.
- $(A \land B)$: $w \Vdash A$이고 $w \Vdash B$이면 귀납 가정에 의해 $u \Vdash A$이고 $u \Vdash B$이다.
- $(A \lor B)$: $w \Vdash A$이면 $u \Vdash A$이고, $w \Vdash B$이면 $u \Vdash B$이다.
- $(A \to B)$: $w \Vdash (A \to B)$이고 $u \preceq u'$, $u' \Vdash A$이면 $w \preceq u'$이므로 $u' \Vdash B$이다. 따라서 $u \Vdash (A \to B)$이다.

둘째 문장은 첫 문장을 $\Gamma$의 원소마다 쓴 것이다.

**(3)** $c$의 위에 있는 세계는 $c$뿐이다. 논리식에 대한 귀납을 쓰고, [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)를 (1)과 견준다. $c \nVdash \bot$이고 $v \not\models \bot$이다. $c \Vdash p_n$은 $c \in V(p_n)$, 곧 $v(p_n) = T$와 같다. (1)(v)에 의해 $c \Vdash \neg A$는 $c \nVdash A$와 같고, 귀납 가정에 의해 $v \not\models A$, 곧 $v \models \neg A$와 같다. $(A \land B)$와 $(A \lor B)$에서는 두 쪽의 조건이 각각 "둘 다"와 "적어도 하나"로 같다. (1)(iv)에 의해 $c \Vdash (A \to B)$는 "$c \nVdash A$이거나 $c \Vdash B$"와 같고, 귀납 가정에 의해 $v \models (A \to B)$와 같다.

할당 $v$가 주어지면 $W = \{0\}$, $\preceq = \{(0, 0)\}$으로 두고, $v(p) = T$이면 $V(p) = \{0\}$, $v(p) = F$이면 $V(p) = \emptyset$으로 둔다. $0$의 위에 있는 세계가 $0$뿐이므로 (유지)가 성립하고, 이 모형에서 얻는 할당은 $v$이다.

**(4)** (i) $u \Vdash \bot$인 $u$가 없으므로, (1)(iv)의 조건 "$w \preceq u$이고 $u \Vdash A$이면 $u \Vdash \bot$"은 $w \preceq u$이고 $u \Vdash A$인 $u$가 없다는 것과 같다. 이것은 (1)(v)의 조건이다.

(ii) (1)(v)에 의해 $w \Vdash \neg\neg A$는 $w \preceq u$인 모든 $u$에서 $u \nVdash \neg A$라는 것과 같다. 다시 (1)(v)에 의해 $u \nVdash \neg A$는 $u \preceq u'$이고 $u' \Vdash A$인 $u'$가 있다는 것과 같다.

**(5)** [[partial-order|부분순서]]의 (4)에 의해 $(U, \preceq)$는 부분순서집합이다. $w \in V(p) \cap U$, $u \in U$, $w \preceq u$이면 (유지)에 의해 $u \in V(p) \cap U$이므로 $\mathcal{K}_U$는 크립키 모형이다. 둘째 주장은 논리식에 대한 귀납으로, 모든 $w \in U$에서 보인다. $U$가 위로 닫혀 있으므로 $w$의 위에 있는 $W$의 원소는 모두 $U$의 원소이고, 따라서 $w$의 위에 있는 세계는 $\mathcal{K}$와 $\mathcal{K}_U$에서 같다. 이것을 (가)라 하자.

- $\bot$은 두 모형의 어느 세계에서도 참이 아니다. $p_n$에서는 $w \in U$이므로 $w \in V(p_n) \cap U$와 $w \in V(p_n)$이 같다.
- $(A \land B)$와 $(A \lor B)$의 참은 $w$에서 $A$, $B$가 참인지로 정해지고, 귀납 가정에 의해 이것은 두 모형에서 같다.
- $\neg A$와 $(A \to B)$의 참은 $w$의 위에 있는 세계 $u$에서 $A$, $B$가 참인지로 정해진다. (가)에 의해 이런 $u$는 두 모형에서 같고 모두 $U$의 원소이므로, 귀납 가정에 의해 $u$에서 $A$, $B$가 참인지도 두 모형에서 같다.

$\{u \in W : w \preceq u\}$는 반사성에 의해 $w$를 원소로 갖고, 추이성에 의해 위로 닫혀 있다.
:::

## 예시와 반례

:::example[세계가 둘인 모형]
$W = \{0, 1\}$에 $0 \preceq 1$인 순서를 주고 $V(p_1) = \{1\}$, 나머지 명제 변수에서는 $V(p) = \emptyset$으로 둡니다. $\{1\}$과 $\emptyset$은 위로 닫혀 있으므로 크립키 모형입니다. $1 \Vdash p_1$이고 $0 \nVdash p_1$입니다. $0$의 위에 $p_1$이 참인 세계 $1$이 있으므로 $0 \nVdash \neg p_1$입니다. 그래서 $0 \nVdash (p_1 \lor \neg p_1)$입니다. 한편 $0$과 $1$의 위에는 모두 $1$이 있으므로 (4)(ii)에 의해 $0 \Vdash \neg\neg p_1$입니다.

(5)를 $U = \{1\}$로 쓰면 세계가 하나인 모형이 되고, 거기서는 (3)에 의해 $(p_1 \lor \neg p_1)$이 참입니다.
:::

:::example[갈라지는 모형]
$W = \{0, 1, 2\}$에 $0 \preceq 1$, $0 \preceq 2$이고 $1$과 $2$는 비교 가능하지 않은 순서를 주고 $V(p_1) = \{1\}$, 나머지에서는 $V(p) = \emptyset$으로 둡니다. $2$의 위에는 $2$뿐이고 $2 \nVdash p_1$이므로 $2 \Vdash \neg p_1$입니다. $0$의 위에는 $1$이 있어 $0 \nVdash \neg p_1$이고, $2$의 위에 $p_1$이 참인 세계가 없으므로 (4)(ii)에 의해 $0 \nVdash \neg\neg p_1$입니다. $0$에서는 $\neg p_1$도 $\neg\neg p_1$도 참이 아닙니다.
:::

:::counterexample[위로 닫혀 있지 않은 $V$]
$0 \preceq 1$인 두 세계에서 $V(p_1) = \{0\}$으로 두면 $0 \in V(p_1)$이고 $0 \preceq 1$이지만 $1 \notin V(p_1)$이므로 (유지)가 깨지고, 이것은 크립키 모형이 아닙니다. 수첩의 비유로는 적었던 사실이 지워진 것입니다. 참의 조건을 그대로 흉내 내면 $0$에서 $p_1$은 참인데 $1$에서는 아니어서 (2)가 성립하지 않습니다.
:::

:::counterexample[아래 세계만 보고 조건문을 정하는 실수]
세계가 둘인 위의 모형에서 $0 \nVdash p_1$이고 $0 \nVdash p_2$입니다. 보통의 진리표처럼 $0$에서만 따지면 $p_1$이 참이 아니므로 $(p_1 \to p_2)$가 참이어야 할 것 같습니다. 그러나 $1 \Vdash p_1$이고 $1 \nVdash p_2$이므로 $0 \nVdash (p_1 \to p_2)$입니다. $0$에서만 따져 참이라고 정했다면 $1$에서는 참이 아니므로 단조성도 깨졌을 것입니다.
:::

## 확인 질문

:::check[$w \Vdash \neg A$인 $w$의 위에 있는 $u$에서 $u \Vdash A$일 수 있는가? $w \nVdash A$인 $w$에서는 어떤가?]
앞의 것은 아닙니다. (1)(v)가 바로 그런 $u$가 없다는 뜻입니다. 뒤의 것은 그럴 수 있습니다. 세계가 둘인 모형에서 $0 \nVdash p_1$이고 $0 \preceq 1$이며 $1 \Vdash p_1$입니다.
:::

:::check[$w$의 위에 있는 세계가 $w$뿐이면 $w \Vdash (A \lor \neg A)$인가?]
그렇습니다. (5)를 $U = \{w\}$로 쓰면 $w$에서의 참은 세계가 하나인 모형에서의 참과 같습니다. 직접 보아도, $w \nVdash A$이면 $w$의 위에 $A$가 참인 세계가 없으므로 $w \Vdash \neg A$입니다.
:::
