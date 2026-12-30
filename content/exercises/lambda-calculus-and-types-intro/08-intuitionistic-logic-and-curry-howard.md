---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[연결사를 조건문 밖으로]
$A$, $B$, $C$는 논리식이다.

1. $((A \lor B) \to C) \vdash_{\mathrm i} ((A \to C) \land (B \to C))$임을 보여라.
2. $((A \to C) \land (B \to C)) \vdash_{\mathrm i} ((A \lor B) \to C)$임을 보여라.
3. $((A \to C) \lor (B \to C)) \vdash_{\mathrm i} ((A \land B) \to C)$임을 보여라.
4. $p$와 $q$가 서로 다른 명제 변수일 때, 3의 화살표를 뒤집은 $((A \land B) \to C) \vdash_{\mathrm i} ((A \to C) \lor (B \to C))$가 $A = p$, $B = q$, $C = (p \land q)$에서 성립하지 않음을 보여라.
:::

:::solution
[[intuitionistic-natural-deduction|직관주의 자연연역]]의 진술을 "자연연역의 (4)"처럼 인용한다.

**1.** $E = ((A \lor B) \to C)$로 두자. $\{E, A\} \vdash_{\mathrm i} (A \lor B)$이므로 자연연역의 (4)(iii)에 의해 $\{E, A\} \vdash_{\mathrm i} C$이고, $E \vdash_{\mathrm i} (A \to C)$이다. $B$에서도 똑같이 $E \vdash_{\mathrm i} (B \to C)$이다. (4)(i)로 둘을 잇는다.

**2.** $G = ((A \to C) \land (B \to C))$로 두자. (4)(i)에 의해 $G \vdash_{\mathrm i} (A \to C)$이고 $G \vdash_{\mathrm i} (B \to C)$이므로 $\{G, A\} \vdash_{\mathrm i} C$이고 $\{G, B\} \vdash_{\mathrm i} C$이다. $\{(A \lor B)\} \vdash_{\mathrm i} (A \lor B)$이므로 (4)(ii)에 의해 $\{G, (A \lor B)\} \vdash_{\mathrm i} C$이고, (4)(iii)에 의해 $G \vdash_{\mathrm i} ((A \lor B) \to C)$이다.

**3.** $\{(A \to C), (A \land B)\}$에서 $A$가, 따라서 $C$가 도출된다. $\{(B \to C), (A \land B)\}$에서는 $B$가, 따라서 $C$가 도출된다. (4)(ii)에 의해 $((A \to C) \lor (B \to C))$와 $(A \land B)$에서 $C$가 도출되고, (4)(iii)으로 $(A \land B)$를 버린다.

**4.** $C = (p \land q)$이면 $\{C\} \vdash_{\mathrm i} C$이므로 $\vdash_{\mathrm i} ((p \land q) \to C)$이다. 뒤집은 것이 성립한다면 추이((3)(iii))에 의해
$$\vdash_{\mathrm i} \bigl((p \to C) \lor (q \to C)\bigr)$$
이고, [[disjunction-property-of-intuitionistic-logic|직관주의 논리의 논리합 성질]]의 (1)에 의해 $\vdash_{\mathrm i} (p \to C)$이거나 $\vdash_{\mathrm i} (q \to C)$이다. 자연연역의 (1)과 [[soundness-of-propositional-natural-deduction|명제 논리의 건전성 정리]]의 (3)에 의해 둘 가운데 하나는 항진식이다. 그러나 $p$에서만 값이 $T$인 할당은 $(p \to (p \land q))$를 만족하지 않고, $q$에서만 값이 $T$인 할당은 $(q \to (p \land q))$를 만족하지 않는다. 모순이다.
:::

:::exercise[이중부정을 벗길 수 있는 논리식]
$\neg\neg A \vdash_{\mathrm i} A$인 논리식 $A$를 **안정된** 논리식이라 하자(이 문제에서만 쓰는 말이다).

1. $\bot$과 모든 $\neg A$가 안정됨을 보여라.
2. $A$와 $B$가 안정되면 $(A \land B)$도 안정됨을 보여라. 또 $B$가 안정되면 $A$가 무엇이든 $(A \to B)$가 안정됨을 보여라.
3. $A$와 $B$가 안정되어도 $(A \lor B)$는 안정되지 않을 수 있음을 보여라.
:::

:::solution
[[intuitionistic-laws-of-negation|부정의 법칙]]의 진술을 "부정의 (2)"처럼 인용한다. 도출을 잇는 것은 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 (3)(iii)이다.

**1.** 부정의 (2)(iii)의 $\neg\neg\bot \vdash_{\mathrm i} \bot$과 (2)(ii)의 $\neg\neg\neg A \vdash_{\mathrm i} \neg A$가 바로 그것이다.

**2.** *논리곱.* 부정의 (9)(i)에 의해 $\neg\neg(A \land B)$에서 $\neg\neg A$와 $\neg\neg B$가 도출된다. $A$와 $B$가 안정되므로 $A$와 $B$가 도출되고, 따라서 $(A \land B)$가 도출된다.

*조건문.* 부정의 (9)(iii)에 의해 $\neg\neg(A \to B) \vdash_{\mathrm i} (\neg\neg A \to \neg\neg B)$이고, (2)(i)에 의해 $A \vdash_{\mathrm i} \neg\neg A$이다. 그래서 $\{\neg\neg(A \to B), A\} \vdash_{\mathrm i} \neg\neg B$이고, $B$가 안정되므로 $\{\neg\neg(A \to B), A\} \vdash_{\mathrm i} B$이다. $A$를 버리면 $\neg\neg(A \to B) \vdash_{\mathrm i} (A \to B)$이다. $A$의 안정됨은 쓰지 않았다.

**3.** $p$가 명제 변수일 때 $A = \neg p$, $B = \neg\neg p$로 두면 1에 의해 둘 다 안정된다. 부정의 (8)을 $\neg p$에 쓰면 $\vdash_{\mathrm i} \neg\neg(\neg p \lor \neg\neg p)$이다. $(\neg p \lor \neg\neg p)$가 안정된다면 $\vdash_{\mathrm i} (\neg p \lor \neg\neg p)$가 되는데, 이것은 [[disjunction-property-of-intuitionistic-logic|직관주의 논리의 논리합 성질]]의 (2)(ii)와 어긋난다.

1과 2를 거듭 쓰면 $\bot$과 부정에서 시작해 $\land$와 $\to$로 만든 논리식은 모두 안정된다. 그 목록에 $\lor$를 더할 수는 없다.
:::

:::exercise[조건문을 논리합으로 고쳐 쓰는 법칙]
$\mathrm{IO} = \{((A \to B) \to (\neg A \lor B)) : A, B \in \mathrm{Frm}\}$으로 두자.

1. 모든 논리식 $A$, $B$에서 $(A \lor \neg A) \vdash_{\mathrm i} ((A \to B) \to (\neg A \lor B))$임을 보여라.
2. 모든 $\Gamma \subseteq \mathrm{Frm}$과 논리식 $C$에서, $\Gamma \vdash C$인 것은 정확히 $\Gamma \cup \mathrm{IO} \vdash_{\mathrm i} C$일 때임을 보여라.
3. $p$와 $q$가 서로 다른 명제 변수일 때 $\nvdash_{\mathrm i} ((p \to q) \to (\neg p \lor q))$임을 대입으로 보여라.
:::

:::solution
[[intuitionistic-natural-deduction|직관주의 자연연역]]의 진술을 "자연연역의 (3)"처럼 인용한다.

**1.** $\{(A \to B), A\} \vdash_{\mathrm i} B$이므로 $\{(A \to B), A\} \vdash_{\mathrm i} (\neg A \lor B)$이다. $\{\neg A\} \vdash_{\mathrm i} (\neg A \lor B)$이다. 자연연역의 (4)(ii)에 의해 $\{(A \lor \neg A), (A \to B)\} \vdash_{\mathrm i} (\neg A \lor B)$이고, $(A \to B)$를 버리면 된다.

**2.** *IO 의 원소에서 배중률이 나온다.* 논리식 $A$에서 $D = ((A \to A) \to (\neg A \lor A)) \in \mathrm{IO}$이다. $\vdash_{\mathrm i} (A \to A)$이므로 $D \vdash_{\mathrm i} (\neg A \lor A)$이고, 두 경우를 나누어 순서를 바꾸면 $D \vdash_{\mathrm i} (A \lor \neg A)$이다. 1에 의해 $\mathrm{IO}$의 모든 원소는 $\mathrm{LEM}$의 원소 하나에서 도출된다.

그러므로 자연연역의 (3)(iv)에 의해, $\Gamma \cup \mathrm{LEM} \vdash_{\mathrm i} C$이면 $\Gamma \cup \mathrm{IO} \vdash_{\mathrm i} C$이고 그 거꾸로도 성립한다. [[classical-principles-over-intuitionistic-logic|배중률, 이중부정 제거, 퍼스의 법칙]]의 (2)에 의해 $\Gamma \cup \mathrm{LEM} \vdash_{\mathrm i} C$인 것은 정확히 $\Gamma \vdash C$일 때이다.

**3.** 도출된다고 하자. $q$를 $p$로 보내고 나머지 명제 변수를 자신으로 보내는 대입에 자연연역의 (7)을 쓰면 $\vdash_{\mathrm i} ((p \to p) \to (\neg p \lor p))$이다. 2의 첫 부분에 의해 $\vdash_{\mathrm i} (p \lor \neg p)$인데, 이것은 [[disjunction-property-of-intuitionistic-logic|직관주의 논리의 논리합 성질]]의 (2)(i)과 어긋난다.
:::

:::exercise[논리곱과 부정만 쓰는 논리식]
1. 논리식 $A$에 $\lor$와 $\to$가 나오지 않으면, $\vdash A$인 것은 정확히 $\vdash_{\mathrm i} A$일 때임을 보여라.
2. 1에서 가정을 허락하면 거짓이 됨을 보여라. 곧 $\lor$와 $\to$가 나오지 않는 논리식 $A$, $B$로서 $B \vdash A$이지만 $B \nvdash_{\mathrm i} A$인 것을 찾아라.
:::

:::solution
**1.** $\vdash_{\mathrm i} A$이면 $\vdash A$라는 것은 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 (1)이다. 거꾸로를 [[propositional-formula|논리식]]의 (2)의 귀납법으로 보인다. 논리식 $A$의 성질을 "$A$에 $\lor$와 $\to$가 나오지 않고 $\vdash A$이면 $\vdash_{\mathrm i} A$이다"로 둔다.

- $A$가 원자 논리식이면 $\vdash A$일 수 없다. 모든 명제 변수에서 값이 $F$인 할당은 $\bot$도 명제 변수도 만족하지 않으므로 $A$는 항진식이 아니고, [[soundness-of-propositional-natural-deduction|명제 논리의 건전성 정리]]의 (3)에 의해 $\nvdash A$이다.
- $A = \neg B$이면 [[glivenko-theorem-for-propositional-logic|글리벤코의 정리]]의 (2)를 $\Gamma = \emptyset$으로 쓴다. 여기서는 귀납 가정이 필요 없다.
- $A = (B \land C)$이고 $\vdash A$이면 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (6)(i)에 의해 $\vdash B$이고 $\vdash C$이다. $B$와 $C$에도 $\lor$와 $\to$가 나오지 않으므로 귀납 가정에 의해 $\vdash_{\mathrm i} B$이고 $\vdash_{\mathrm i} C$이며, 따라서 $\vdash_{\mathrm i} (B \land C)$이다.
- $A = (B \lor C)$이거나 $A = (B \to C)$이면 가정이 거짓이므로 보일 것이 없다.

**2.** 명제 변수 $p$로 $B = \neg\neg p$, $A = p$로 둔다. 글리벤코의 정리의 (1)에 의해 $\neg\neg p \vdash p$인 것은 $\neg\neg p \vdash_{\mathrm i} \neg\neg p$와 같으므로 성립한다. $\neg\neg p \vdash_{\mathrm i} p$라면 연역 정리에 의해 $\vdash_{\mathrm i} (\neg\neg p \to p)$인데, 이것은 [[disjunction-property-of-intuitionistic-logic|직관주의 논리의 논리합 성질]]의 (2)(iii)과 어긋난다.

1은 $\lor$와 $\to$를 쓰지 않는 한 두 논리의 정리가 같다는 것이다. 배중률과 퍼스의 법칙에 그 두 연결사가 나오는 것은 우연이 아니다.
:::

:::exercise[배중률이 필요한 만큼]
$S \subseteq \mathrm{PVar}$이고 $E_S = \{(p \lor \neg p) : p \in S\}$라 하자. $A$는 나오는 명제 변수가 모두 $S$의 원소인 논리식이다.

1. $E_S \vdash_{\mathrm i} (A \lor \neg A)$임을 보여라.
2. $\Gamma$가 논리식의 집합일 때, $\Gamma \vdash A$인 것은 정확히 $\Gamma \cup E_S \vdash_{\mathrm i} A$일 때임을 보여라. $\Gamma$의 원소에는 $S$에 없는 명제 변수가 나와도 된다.
3. 명제 변수가 나오지 않는 논리식 $A$에 대해 2는 무엇을 말하는가?
:::

:::solution
[[intuitionistic-laws-of-negation|부정의 법칙]]의 진술을 "부정의 (2)"처럼 인용한다.

**1.** 나오는 명제 변수가 모두 $S$의 원소인 논리식 $A$에 대한 귀납법을 쓴다. $B$와 $C$에서 성립한다고 하고, 가정한 두 논리합으로 경우를 나눈다([[intuitionistic-natural-deduction|직관주의 자연연역]]의 (4)(ii)). 경우마다 $A$나 $\neg A$가 도출되는 것을 보이면 된다.

- $A = \bot$: 부정의 (2)(iii)에 의해 $\vdash_{\mathrm i} \neg\bot$이다.
- $A = p$: $p \in S$이므로 $(p \lor \neg p) \in E_S$이다.
- $A = \neg B$: $B$이면 $\neg\neg B$이고(부정의 (2)(i)), $\neg B$이면 $\neg B$이다.
- $A = (B \land C)$: $B$이고 $C$이면 $(B \land C)$이다. $\neg B$이거나 $\neg C$이면 부정의 (6)(i)에 의해 $\neg(B \land C)$이다.
- $A = (B \lor C)$: $B$이거나 $C$이면 $(B \lor C)$이다. $\neg B$이고 $\neg C$이면 부정의 (5)(ii)에 의해 $\neg(B \lor C)$이다.
- $A = (B \to C)$: $C$이거나 $\neg B$이면 부정의 (7)(ii)에 의해 $(B \to C)$이다. $B$이고 $\neg C$이면, $(B \to C)$를 더했을 때 $C$가, 따라서 $\bot$이 도출되므로 $\neg(B \to C)$이다.

**2.** $\Gamma \vdash A$라 하자. [[glivenko-theorem-for-propositional-logic|글리벤코의 정리]]의 (1)에 의해 $\Gamma \vdash_{\mathrm i} \neg\neg A$이다. 1과 [[classical-principles-over-intuitionistic-logic|배중률, 이중부정 제거, 퍼스의 법칙]]의 (1)(i)에 의해 $E_S \vdash_{\mathrm i} (\neg\neg A \to A)$이다. 둘을 이으면 $\Gamma \cup E_S \vdash_{\mathrm i} A$이다.

거꾸로 $\Gamma \cup E_S \vdash_{\mathrm i} A$이면 $E_S \subseteq \mathrm{LEM}$이므로 단조에 의해 $\Gamma \cup \mathrm{LEM} \vdash_{\mathrm i} A$이고, 같은 항목의 (2)에 의해 $\Gamma \vdash A$이다.

**3.** $S = \emptyset$으로 둘 수 있고 $E_S = \emptyset$이다. 그래서 $\bot$과 연결사만으로 된 $A$에서는 $\Gamma \vdash A$인 것과 $\Gamma \vdash_{\mathrm i} A$인 것이 같다. 예를 들어 $((\bot \to \bot) \lor \bot)$이 그런 논리식이다.

결론에 나오는 명제 변수의 배중률만 있으면 고전 논리와 같은 결론을 얻는다. $\mathrm{LEM}$ 전체를 더할 필요는 없다.
:::

:::exercise[증명 항을 이어 붙이고 줄이기]
$A$, $B$, $C$는 논리식이다. 다음 두 항을 둔다.
$$
\begin{aligned}
N_1 = \lambda\bigl(\mathsf{pair}\,&(\lambda(v_1(\mathsf{in}_1v_0))) \\
&(\lambda(v_1(\mathsf{in}_2v_0)))\bigr), \\
N_2 = \lambda\lambda\bigl(\mathsf{case}\,&v_0\,(\mathsf{pr}_1v_1)\,(\mathsf{pr}_2v_1)\bigr)
\end{aligned}
$$

1. $F = ((A \lor B) \to C)$, $G = ((A \to C) \land (B \to C))$일 때 $\varepsilon \vdash_{\mathrm i} N_1 : F \to G$이고 $\varepsilon \vdash_{\mathrm i} N_2 : G \to F$임을 보여라.
2. 맥락 $\langle F \rangle$에서 $N_2(N_1v_0)$을 베타–델타 정규형까지 줄여라. 결과는 $v_0$인가?
3. 2에서 얻은 정규형을 $E$라 하자. 모든 항 $M$에서 $E(\mathsf{in}_1M) \twoheadrightarrow_{\beta\delta} v_0(\mathsf{in}_1M)$이고 $E(\mathsf{in}_2M) \twoheadrightarrow_{\beta\delta} v_0(\mathsf{in}_2M)$임을 보여라.
:::

:::solution
[[curry-howard-correspondence|커리–하워드 대응]]의 상수와 그 (2)의 되읽기를 쓴다.

**1.** 맥락 $\langle A, F \rangle$에서 $v_0$은 $A$, $v_1$은 $F$이므로 $\mathsf{in}_1v_0$의 유형은 $(A \lor B)$이고 $v_1(\mathsf{in}_1v_0)$의 유형은 $C$이다. 그래서 맥락 $\langle F \rangle$에서 $\lambda(v_1(\mathsf{in}_1v_0))$의 유형은 $A \to C$이다. 같은 방법으로 $\lambda(v_1(\mathsf{in}_2v_0))$의 유형은 $B \to C$이다. 둘을 $\mathsf{pair}$로 묶은 것의 유형이 $G$이므로 $\varepsilon \vdash_{\mathrm i} N_1 : F \to G$이다.

맥락 $\langle (A \lor B), G \rangle$에서 $\mathsf{pr}_1v_1$과 $\mathsf{pr}_2v_1$의 유형은 $A \to C$와 $B \to C$이고 $v_0$의 유형은 $(A \lor B)$이다. $\mathsf{case}$를 쓴 항의 유형은 $C$이므로 $\varepsilon \vdash_{\mathrm i} N_2 : G \to F$이다.

**2.** $N_1$의 본체에서 $0$번 변수에 $v_0$을 넣어도 본체는 그대로이다. 그래서
$$
\begin{aligned}
N_1v_0 \to_\beta P = \mathsf{pair}\,&(\lambda(v_1(\mathsf{in}_1v_0))) \\
&(\lambda(v_1(\mathsf{in}_2v_0)))
\end{aligned}
$$
이다. $N_2P$를 줄이면 $P$가 $\lambda$ 하나 안으로 들어가므로 자유 변수의 번호가 $1$ 커진다. 곧
$$
\begin{aligned}
P' = \mathsf{pair}\,&(\lambda(v_2(\mathsf{in}_1v_0))) \\
&(\lambda(v_2(\mathsf{in}_2v_0)))
\end{aligned}
$$
로 두면
$$
\begin{aligned}
&N_2(N_1v_0) \to_\beta N_2P \\
&\quad \to_\beta \lambda\bigl(\mathsf{case}\,v_0\,(\mathsf{pr}_1P')\,(\mathsf{pr}_2P')\bigr)
\end{aligned}
$$
이다. [[reduction-of-proof-terms|증명 항의 축약]]의 델타 축약 두 걸음으로
$$
\begin{aligned}
E = \lambda\bigl(\mathsf{case}\,v_0\,&(\lambda(v_2(\mathsf{in}_1v_0))) \\
&(\lambda(v_2(\mathsf{in}_2v_0)))\bigr)
\end{aligned}
$$
에 이른다. $E$에는 추상화를 적용한 곳이 없고, $\mathsf{case}$의 첫 인수가 변수이며, 다른 델타 레덱스의 머리인 $\mathsf{pr}_1$, $\mathsf{pr}_2$, $\mathsf{unneg}$이 나오지 않는다. 그러므로 $E$는 베타–델타 정규형이다. $E$는 추상화이므로 $v_0$이 아니다. 같은 항목의 (2)에 의해 $E$는 맥락 $\langle F \rangle$에서 $v_0$과 같은 유형 $F$를 갖는다.

**3.** $E(\mathsf{in}_1M)$을 한 걸음 베타 축약하면 $\lambda$ 하나가 벗겨지므로, 안의 $v_2$는 $v_1$이 되고 $\mathsf{case}$의 첫 인수에 $\mathsf{in}_1M$이 들어간다.
$$
\begin{aligned}
&E(\mathsf{in}_1M) \\
&\quad \to_\beta \mathsf{case}\,(\mathsf{in}_1M) \\
&\qquad\quad (\lambda(v_1(\mathsf{in}_1v_0)))\,(\lambda(v_1(\mathsf{in}_2v_0))) \\
&\quad \to_\delta (\lambda(v_1(\mathsf{in}_1v_0)))M \\
&\quad \to_\beta v_0(\mathsf{in}_1M)
\end{aligned}
$$
$\mathsf{in}_2$에서는 델타 축약이 뒤의 함수를 고르므로 같은 방법으로 $v_0(\mathsf{in}_2M)$에 이른다.

$F$의 증명을 $G$의 증명으로 바꾸었다가 되돌리면 처음의 항과 다른 정규형이 되지만, 어느 쪽인지 드러난 증명을 넣으면 처음의 항에 넣은 것과 같은 곳으로 간다.
:::
