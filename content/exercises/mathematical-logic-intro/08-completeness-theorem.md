---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Derivations with Quantifiers 절, 둘째 Problem, content/first-order-logic/natural-deduction/proving-things-quant.tex:245–253 — 문제 '어떤 원소가 그러하면 모두가 그러하다'는 그 3(250줄)과 같은 문장이고(출처는 도출을 적게 하고, 이 문제는 타당성과 완전성 정리로 보인다), 문제 '헨킨 집합에서 전칭의 부정'은 그 1(248줄)의 문장과 같은 꼴을 헨킨 집합의 원소로 다룬다"
added: 2026-12-16
---

:::exercise[헨킨 집합이 아닌 집합의 닫힌 항 구조]
$\dot{c} = f^0_1$, $\dot{g} = f^1_1$, $\dot{P} = R^1_1$로 두고 $L = \{\dot{c}, \dot{g}, \dot{P}\}$, $\Gamma = \{\dot{P}(\dot{c}), \forall x_1 (\dot{P}(x_1) \to \dot{P}(\dot{g}(x_1)))\}$라 하자. 닫힌 항 구조 $\mathfrak{T}_\Gamma$는 [[term-model|닫힌 항 구조]]의 것이다.

1. $\mathfrak{T}_\Gamma \models \dot{P}(\dot{c})$이지만 $\mathfrak{T}_\Gamma \not\models \forall x_1 (\dot{P}(x_1) \to \dot{P}(\dot{g}(x_1)))$임을 보여라. 곧 $\mathfrak{T}_\Gamma$는 $\Gamma$의 모형이 아니다.
2. 닫힌 $L$-항의 열을 $t_1 = \langle \dot{c} \rangle$, $t_{k+1} = \dot{g}\, t_k$로 정하자. $\Gamma \subseteq \Gamma^*$인 헨킨 집합 $\Gamma^*$가 있고, 그런 $\Gamma^*$마다 모든 자연수 $k$에서 $\dot{P}(t_k) \in \Gamma^*$임을 보여라.
:::

:::solution
1. 닫힌 항 구조의 정의에 의해 $\langle t \rangle \in \dot{P}^{\mathfrak{T}_\Gamma}$인 것은 정확히 $\langle \dot{P} \rangle \frown t \in \Gamma$일 때이다. $\langle \dot{P} \rangle \frown t \in \Gamma$인 것은 정확히 $\langle \dot{P} \rangle \frown t = \langle \dot{P}, \dot{c} \rangle$일 때, 곧 $t = \langle \dot{c} \rangle$일 때이다([[string-of-symbols|기호열]]의 (3)의 (vi)와 (iv)). $\Gamma$의 둘째 원소는 $1$에서의 값이 $\forall$이어서 $\langle \dot{P} \rangle \frown t$ 꼴이 아니다(같은 항목의 (1)). 그래서 닫힌 항 구조의 (4)의 (i)에 의해 $\mathfrak{T}_\Gamma \models \dot{P}(\dot{c})$이고, $\dot{g}(\dot{c}) \ne \langle \dot{c} \rangle$(길이가 $2$와 $1$로 다르다. 기호열의 (1))이므로 $\mathfrak{T}_\Gamma \not\models \dot{P}(\dot{g}(\dot{c}))$이다.

   $E = (\dot{P}(x_1) \to \dot{P}(\dot{g}(x_1)))$로 두면 $E(\dot{c}/x_1) = (\dot{P}(\dot{c}) \to \dot{P}(\dot{g}(\dot{c})))$이고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (iii)에 의해 이 문장은 $\mathfrak{T}_\Gamma$에서 거짓이다. 닫힌 항 구조의 (3)에 의해 $\mathfrak{T}_\Gamma \not\models \forall x_1 E$이다. $\Gamma$가 헨킨 집합이 아니어서 $\Gamma$의 원소가 아닌 원자 문장 $\dot{P}(\dot{g}(\dot{c}))$를 $\mathfrak{T}_\Gamma$가 거짓으로 만든다.

2. 정의역이 $\mathbb{Z}_{\ge 0}$이고 $\dot{c}$를 $0$으로, $\dot{g}$를 $n$에서의 값이 $n + 1$인 함수로, $\dot{P}$를 $\mathbb{Z}_{\ge 0}^{\{1\}}$ 전체로 해석한 $L$-구조는 $\Gamma$의 모형이다($\dot{P}(x_1)$과 $\dot{P}(\dot{c})$를 모든 할당이 만족시킨다). $\Gamma \subseteq \mathrm{Sent}_L$이므로 [[satisfiable-implies-consistent|만족가능하면 무모순이다]]의 (4)에 의해 $\Gamma$는 무모순이고, [[henkin-extension-lemma|헨킨 확장 보조정리]]의 (3)에 의해 $\Gamma \subseteq \Gamma^*$인 헨킨 집합 $\Gamma^*$가 있다. 열 $(t_k)$는 [[recursion-theorem|재귀 정리]]로 정해진다.

   그런 $\Gamma^*$에서 $k$에 대한 귀납을 쓴다. $k = 1$이면 $\dot{P}(t_1) = \dot{P}(\dot{c}) \in \Gamma \subseteq \Gamma^*$이다. $\dot{P}(t_k) \in \Gamma^*$라 하자. $\forall x_1 E \in \Gamma^*$이므로 [[henkin-set|헨킨 집합]]의 (8)에 의해 $E(t_k/x_1) = (\dot{P}(t_k) \to \dot{P}(\dot{g}\, t_k)) \in \Gamma^*$이고, 같은 항목의 (6)에 의해 $\dot{P}(\dot{g}\, t_k) = \dot{P}(t_{k+1}) \in \Gamma^*$이다. 1의 $\Gamma$와 달리 $\Gamma^*$에는 $\dot{P}(t_k)$가 모두 들어 있다. 실제로 [[term-model-with-identity|닫힌 항의 몫 구조와 진리 보조정리]]의 (6)에 의해 $\mathfrak{Q}_{\Gamma^*} \models \Gamma^*$이고, $\Gamma \subseteq \Gamma^*$이다.
:::

:::exercise[헨킨 집합에서 전칭의 부정]
$\Gamma$가 언어 $L$의 헨킨 집합이고 $x$가 변수, $E$가 $\operatorname{FV}(E) \subseteq \{x\}$인 $L(\mathfrak{a})$-논리식이라 하자. $\neg \forall x E \in \Gamma$인 것은 정확히 $\exists x \neg E \in \Gamma$일 때임을 보여라.
:::

:::solution
[[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 정의식에 의해 $\operatorname{FV}(\neg E) = \operatorname{FV}(E) \subseteq \{x\}$이고, [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의식에 의해 닫힌 $L(\mathfrak{a})$-항 $t$마다 $(\neg E)(t/x) = \neg\, E(t/x)$이다. [[henkin-set|헨킨 집합]]의 번호를 쓰면 다음이 차례로 같은 조건이다.
- $\neg \forall x E \in \Gamma$.
- $\forall x E \notin \Gamma$ ((2)).
- 어떤 닫힌 $L(\mathfrak{a})$-항 $t$에서 $E(t/x) \notin \Gamma$ ((8)의 부정).
- 어떤 닫힌 $L(\mathfrak{a})$-항 $t$에서 $\neg\, E(t/x) \in \Gamma$, 곧 $(\neg E)(t/x) \in \Gamma$ ((2)).
- $\exists x \neg E \in \Gamma$ ((9)를 $\neg E$에 쓴다).
:::

:::exercise[같음이 자명한 헨킨 집합]
$L$이 언어이고 $\Gamma$가 헨킨 집합이며, 닫힌 $L(\mathfrak{a})$-항 $t$, $t'$에서 $t \doteq t' \in \Gamma$인 것이 $t = t'$일 때뿐이라 하자. $D = \mathrm{CTrm}_{L(\mathfrak{a})}$, $q(t) = [t]$는 [[term-model-with-identity|닫힌 항의 몫 구조와 진리 보조정리]]의 것이다.

1. $q$가 $\mathfrak{T}_\Gamma$에서 $\mathfrak{Q}_\Gamma$로의 동형사상임을 보이고, $\mathfrak{T}_\Gamma \models \Gamma$임을 보여라.
2. 닫힌 항 구조 $\mathfrak{T}_\emptyset$에서 참인 $L(\mathfrak{a})$-문장 전체의 집합 $\Gamma_{\mathfrak{T}_\emptyset}$이 1의 가정을 만족시킴을 보여라.
:::

:::solution
1. [[henkin-set|헨킨 집합]]의 (7)의 (i)에 의해 $t \doteq t \in \Gamma$이므로 $t \approx_\Gamma t'$인 것은 정확히 $t = t'$일 때이다. 몫 구조의 (1)의 (i)에 의해 $q(t) = q(t')$이면 $t \approx_\Gamma t'$, 곧 $t = t'$이므로 $q$는 단사이고, 같은 항목의 (7)에 의해 전사이다.

   동형사상의 조건 (a): $L(\mathfrak{a})$의 $k$자리 항 기호 $f$($k \ge 1$)와 $t_1, \dots, t_k \in D$에서 [[term-model|닫힌 항 구조]]의 (1)과 몫 구조의 (3)에 의해
   $$
   \begin{aligned}
   &q(f^{\mathfrak{T}_\Gamma}(t_1, \dots, t_k)) \\
   &= [f t_1 \dots t_k] \\
   &= f^{\mathfrak{Q}_\Gamma}([t_1], \dots, [t_k])
   \end{aligned}
   $$
   이고, $0$자리 항 기호 $c$에서 $q(c^{\mathfrak{T}_\Gamma}) = [\langle c \rangle] = c^{\mathfrak{Q}_\Gamma}$이다. 조건 (b): $L$의 $k$자리 관계 기호 $R$에서 $\langle t_1, \dots, t_k \rangle \in R^{\mathfrak{T}_\Gamma}$인 것은 닫힌 항 구조의 정의에 의해 정확히 $R t_1 \dots t_k \in \Gamma$일 때이고, 몫 구조의 (3)에 의해 이것은 정확히 $\langle [t_1], \dots, [t_k] \rangle \in R^{\mathfrak{Q}_\Gamma}$일 때이다. 그래서 $q$는 [[isomorphic-structures|구조의 동형]]의 동형사상이다.

   몫 구조의 (6)(진리 보조정리)에 의해 $\mathfrak{Q}_\Gamma \models \Gamma$이고, 구조의 동형의 (4)에 의해 $\mathfrak{T}_\Gamma \models \Gamma$이다. 이 가정이 없으면 [[term-model|닫힌 항 구조]]의 (4)의 (ii)에 의해 $\mathfrak{T}_\Gamma$는 $t \doteq t' \in \Gamma$인 서로 다른 $t$, $t'$에서 그 문장을 거짓으로 만들므로 $\Gamma$의 모형이 아니다.

2. 닫힌 항 구조의 (3)에 의해 $\mathfrak{T}_\emptyset$은 덮인 $L(\mathfrak{a})$-구조이므로 헨킨 집합의 (10)에 의해 $\Gamma_{\mathfrak{T}_\emptyset}$은 헨킨 집합이다. 닫힌 항 $t$, $t'$에서 $t \doteq t' \in \Gamma_{\mathfrak{T}_\emptyset}$인 것은 정의에 의해 정확히 $\mathfrak{T}_\emptyset \models t \doteq t'$일 때이고, 닫힌 항 구조의 (4)의 (ii)에 의해 정확히 $t = t'$일 때이다. 그래서 1의 가정이 성립한다.
:::

:::exercise[어떤 원소가 그러하면 모두가 그러하다]
$\dot{P} = R^1_1$, $L = \{\dot{P}\}$로 두자.
$$
\vdash_L \exists x_1 (\dot{P}(x_1) \to \forall x_2 \dot{P}(x_2))
$$
임을, 도출을 적지 않고 보여라.
:::

:::solution
$A = \exists x_1 E$, $E = (\dot{P}(x_1) \to \forall x_2 \dot{P}(x_2))$로 둔다. $\operatorname{FV}(E) = \{x_1\}$이므로 $A$는 $L$-문장이다. $\mathfrak{M}$을 정의역이 $D$인 아무 $L$-구조, $s$를 아무 할당이라 하자. $\forall x_2 \dot{P}(x_2)$는 문장이므로 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (3)에 의해 그 만족은 할당에 기대지 않는다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii), (iv)와 (3)의 (i)에 의해 $\mathfrak{M} \models E[s[a/x_1]]$인 것은 정확히 $\langle a \rangle \notin \dot{P}^{\mathfrak{M}}$이거나 $\mathfrak{M} \models \forall x_2 \dot{P}(x_2)$일 때이다.
- $\mathfrak{M} \models \forall x_2 \dot{P}(x_2)$이면, $D$는 공집합이 아니므로 아무 $a \in D$가 $E$를 만족시키는 값이다.
- 그렇지 않으면 만족은 자유변수의 값으로 정해진다의 (5)의 (ii)에 의해 $\langle a \rangle \notin \dot{P}^{\mathfrak{M}}$인 $a \in D$가 있고, 그 $a$가 $E$를 만족시키는 값이다.

어느 경우든 만족은 자유변수의 값으로 정해진다의 (5)의 (iii)에 의해 $\mathfrak{M} \models A$이다. 그래서 $A$는 타당하고, [[completeness-theorem|완전성 정리]]의 (3)의 (iii)에 의해 $\vdash_L A$이다. 완전성 정리는 도출이 있다는 것만 주고 그 도출을 적어 주지는 않는다.
:::

:::exercise[덮인 구조는 자기 문장의 몫 구조와 동형]
$L$이 언어이고 $\mathfrak{M}$이 정의역이 $D_{\mathfrak{M}}$인 덮인 $L(\mathfrak{a})$-구조라 하자. $\Gamma = \Gamma_{\mathfrak{M}}$은 [[henkin-set|헨킨 집합]]의 (10)의 것이고, $D = \mathrm{CTrm}_{L(\mathfrak{a})}$, $[t]$, $\mathfrak{Q}_\Gamma$는 [[term-model-with-identity|닫힌 항의 몫 구조와 진리 보조정리]]의 것이다.

1. 닫힌 $L(\mathfrak{a})$-항 $t$, $t'$에서 $[t] = [t']$인 것은 정확히 $t^{\mathfrak{M}} = t'^{\mathfrak{M}}$일 때임을 보여라.
2. $[t]$를 $t^{\mathfrak{M}}$으로 보내는 함수 $h : D/{\approx_\Gamma} \to D_{\mathfrak{M}}$이 있고, $h$가 $\mathfrak{Q}_\Gamma$에서 $\mathfrak{M}$으로의 동형사상임을 보여라.
:::

:::solution
1. 몫 구조의 (1)의 (i)에 의해 $[t] = [t']$인 것은 정확히 $t \doteq t' \in \Gamma$일 때이고, $\Gamma$의 정의에 의해 정확히 $\mathfrak{M} \models t \doteq t'$일 때이며, [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)에 의해 정확히 $t^{\mathfrak{M}} = t'^{\mathfrak{M}}$일 때이다.

2. 관계 $h = \{([t], t^{\mathfrak{M}}) : t \in D\}$를 생각한다. 몫 구조의 (7)에 의해 $D/{\approx_\Gamma}$의 모든 원소는 어떤 $[t]$이고, 1에 의해 $[t] = [t']$이면 $t^{\mathfrak{M}} = t'^{\mathfrak{M}}$이므로 $h$는 $D/{\approx_\Gamma}$에서 $D_{\mathfrak{M}}$으로의 함수이다. 거꾸로 $t^{\mathfrak{M}} = t'^{\mathfrak{M}}$이면 1에 의해 $[t] = [t']$이므로 $h$는 단사이고, $\mathfrak{M}$이 덮인 구조이므로 $D_{\mathfrak{M}}$의 모든 원소는 어떤 $t^{\mathfrak{M}} = h([t])$여서 전사이다.

   조건 (a): $k \ge 1$인 $k$자리 항 기호 $f$에서 몫 구조의 (3)과 만족은 자유변수의 값으로 정해진다의 (1)에 의해
   $$
   \begin{aligned}
   &h(f^{\mathfrak{Q}_\Gamma}([t_1], \dots, [t_k])) \\
   &= h([f t_1 \dots t_k]) \\
   &= f^{\mathfrak{M}}(t_1^{\mathfrak{M}}, \dots, t_k^{\mathfrak{M}})
   \end{aligned}
   $$
   이고, 이것은 $f^{\mathfrak{M}}(h([t_1]), \dots, h([t_k]))$이다. $0$자리 항 기호 $c$에서 $h(c^{\mathfrak{Q}_\Gamma}) = h([\langle c \rangle]) = c^{\mathfrak{M}}$이다. 몫 구조의 (2)의 (i), (iii)에 의해 $(D/{\approx_\Gamma})^{\{1, \dots, k\}}$의 모든 원소는 어떤 $\langle [t_1], \dots, [t_k] \rangle$이므로 이것으로 (a)가 모든 열에서 확인된다. 조건 (b): $L$의 $k$자리 관계 기호 $R$에서, 몫 구조의 (3), $\Gamma$의 정의, 항의 값과 만족의 (2)의 (ii)에 의해
   - $\langle [t_1], \dots, [t_k] \rangle \in R^{\mathfrak{Q}_\Gamma}$,
   - $R t_1 \dots t_k \in \Gamma$,
   - $\mathfrak{M} \models R t_1 \dots t_k$,
   - $\langle t_1^{\mathfrak{M}}, \dots, t_k^{\mathfrak{M}} \rangle \in R^{\mathfrak{M}}$

   가 차례로 같은 조건이다. 그래서 $h$는 [[isomorphic-structures|구조의 동형]]의 동형사상이고 $\mathfrak{Q}_\Gamma \cong \mathfrak{M}$이다. 덮인 구조는 그 구조에서 참인 문장 전체로부터 몫 구조로 다시 만들어진다.
:::

:::exercise[증가하지 않는 무모순 집합열]
$\dot{P} = R^1_1$, $L = \{\dot{P}\}$로 두고, 자연수 $n$마다 $n$이 홀수이면 $\Gamma_n = \{\dot{P}(\mathfrak{a}_1)\}$, 짝수이면 $\Gamma_n = \{\neg \dot{P}(\mathfrak{a}_1)\}$로 둔다.

1. 모든 $\Gamma_n$이 무모순이지만 $\bigcup_{n=1}^{\infty} \Gamma_n$이 모순인 집합임을 보여라.
2. 1이 [[henkin-extension-lemma|헨킨 확장 보조정리]]의 (1)과 어긋나지 않는 까닭을 말하라.
:::

:::solution
1. 정의역이 $\{1\}$이고 매개 상수를 모두 $1$로 해석하며 $\dot{P}$를 $\{\langle 1 \rangle\}$로 해석한 $L(\mathfrak{a})$-구조를 $\mathfrak{M}_1$, $\dot{P}$를 $\emptyset$으로 해석한 것을 $\mathfrak{M}_0$이라 하자. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\mathfrak{M}_1 \models \dot{P}(\mathfrak{a}_1)$이고 $\mathfrak{M}_0 \models \neg \dot{P}(\mathfrak{a}_1)$이다. 그래서 모든 $\Gamma_n$은 만족가능하고 [[satisfiable-implies-consistent|만족가능하면 무모순이다]]의 (1)에 의해 무모순이다.

   합집합은 $\{\dot{P}(\mathfrak{a}_1), \neg \dot{P}(\mathfrak{a}_1)\}$이다($n = 1$, $2$). [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)에 의해 이 집합에서 $\dot{P}(\mathfrak{a}_1)$과 $\neg \dot{P}(\mathfrak{a}_1)$이 둘 다 도출되고, 같은 항목의 (7)의 (iv)의 둘째 문장으로 $\bot$이 도출된다. 그래서 모순인 집합이다.

2. 헨킨 확장 보조정리의 (1)은 **증가하는** 집합열에 대한 것이다. $\Gamma_1 = \{\dot{P}(\mathfrak{a}_1)\}$은 $\Gamma_2 = \{\neg \dot{P}(\mathfrak{a}_1)\}$의 부분집합이 아니므로 이 열은 증가하지 않는다. 증가하는 열이면 합집합의 유한 부분집합이 한 항에 들어가므로(유한성), 모순이 생기려면 한 항이 이미 모순이어야 하는데, 이 열에서는 모순을 만드는 두 문장이 서로 다른 항에만 있다.
:::
